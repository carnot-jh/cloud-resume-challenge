import importlib
import json
import os
import unittest
from datetime import datetime, timezone
from unittest.mock import patch

import boto3
from botocore.exceptions import ClientError
from moto import mock_aws


class CounterTests(unittest.TestCase):
    def setUp(self):
        self.env = patch.dict(os.environ, {
            "AWS_DEFAULT_REGION": "ap-northeast-2",
            "AWS_ACCESS_KEY_ID": "testing", "AWS_SECRET_ACCESS_KEY": "testing",
            "AWS_SESSION_TOKEN": "testing", "AWS_EC2_METADATA_DISABLED": "true",
        })
        self.env.start()
        self.addCleanup(self.env.stop)
        self.aws = mock_aws()
        self.aws.start()
        self.addCleanup(self.aws.stop)
        db = boto3.resource("dynamodb")
        self.table = db.create_table(
            TableName="cloud-resume-challenge-visitors",
            KeySchema=[{"AttributeName": "id", "KeyType": "HASH"}],
            AttributeDefinitions=[{"AttributeName": "id", "AttributeType": "S"}],
            BillingMode="PAY_PER_REQUEST",
        )
        import lambda_function
        self.app = importlib.reload(lambda_function)
        self.clock = patch.object(self.app, "datetime")
        self.now = self.clock.start()
        self.addCleanup(self.clock.stop)
        self.set_time(2026, 11, 17, 3, 0)

    def set_time(self, year, month, day, hour, minute):
        instant = datetime(year, month, day, hour, minute, tzinfo=timezone.utc)
        self.now.now.side_effect = lambda tz: instant.astimezone(tz)

    def seed(self, **values):
        self.table.put_item(Item={"id": "visitors", **values})

    def item(self):
        return self.table.get_item(Key={"id": "visitors"})["Item"]

    def test_first_visit_creates_counts(self):
        self.app.increment_visits()
        self.assertEqual(self.item(), {"id": "visitors", "count": 1,
                         "today_count": 1, "visit_date": "2026-11-17"})

    def test_same_day_increments_both(self):
        self.seed(count=40, today_count=5, visit_date="2026-11-17")
        self.app.increment_visits()
        self.app.increment_visits()
        self.assertEqual(self.item()["count"], 42)
        self.assertEqual(self.item()["today_count"], 7)

    def test_korean_midnight_resets_daily_only(self):
        self.seed(count=40, today_count=5, visit_date="2026-11-17")
        self.set_time(2026, 11, 17, 14, 59)
        self.app.increment_visits()
        self.assertEqual(self.item()["today_count"], 6)
        self.set_time(2026, 11, 17, 15, 0)
        self.app.increment_visits()
        self.assertEqual(self.item()["count"], 42)
        self.assertEqual(self.item()["today_count"], 1)
        self.assertEqual(self.item()["visit_date"], "2026-11-18")

    def test_old_total_is_preserved_without_daily_fields(self):
        self.seed(count=90)
        self.app.increment_visits()
        self.assertEqual(self.item()["count"], 91)
        self.assertEqual(self.item()["today_count"], 1)

    def test_competing_rollover_retries_without_resetting_again(self):
        self.seed(count=10, today_count=4, visit_date="2026-11-16")
        original = self.app.table.update_item
        calls = 0
        def competing_request(**kwargs):
            nonlocal calls
            calls += 1
            if calls == 2:
                self.seed(count=11, today_count=1, visit_date="2026-11-17")
            return original(**kwargs)
        with patch.object(self.app.table, "update_item", side_effect=competing_request):
            self.app.increment_visits()
        self.assertEqual(self.item()["count"], 12)
        self.assertEqual(self.item()["today_count"], 2)

    def test_conflicts_have_bounded_retries(self):
        self.seed(count=10, today_count=1, visit_date="2026-11-18")
        with patch.object(self.app.table, "update_item", wraps=self.app.table.update_item) as update:
            with self.assertRaises(RuntimeError):
                self.app.increment_visits()
            self.assertEqual(update.call_count, 6)
        self.assertEqual(self.item()["count"], 10)

    def test_permission_error_is_not_reported_as_success(self):
        error = ClientError({"Error": {"Code": "AccessDeniedException", "Message": "Denied"}}, "UpdateItem")
        with patch.object(self.app.table, "update_item", side_effect=error) as update:
            with self.assertRaises(ClientError):
                self.app.lambda_handler({}, None)
            self.assertEqual(update.call_count, 1)

    def test_response_contains_integer_counts_and_disables_cache(self):
        response = self.app.lambda_handler({}, None)
        self.assertEqual(response["statusCode"], 200)
        self.assertEqual(response["headers"]["Content-Type"], "application/json")
        self.assertEqual(response["headers"]["Cache-Control"], "no-store")
        body = json.loads(response["body"])
        self.assertEqual(body, {"count": 1, "today": 1})
        self.assertIs(type(body["count"]), int)
        self.assertIs(type(body["today"]), int)


if __name__ == "__main__":
    unittest.main()
