import json
from datetime import datetime
from zoneinfo import ZoneInfo

import boto3

table = boto3.resource("dynamodb").Table("cloud-resume-challenge-visitors")
korea_timezone = ZoneInfo("Asia/Seoul")
condition_failed = table.meta.client.exceptions.ConditionalCheckFailedException


def increment_visits():
    for _ in range(3):
        day = datetime.now(korea_timezone).date().isoformat()
        update = {
            "Key": {"id": "visitors"},
            "ExpressionAttributeNames": {
                "#day": "visit_date",
                "#today": "today_count",
                "#count": "count",
            },
            "ExpressionAttributeValues": {":day": day, ":one": 1},
            "ReturnValues": "UPDATED_NEW",
        }

        try:
            return table.update_item(
                **update,
                ConditionExpression="#day = :day",
                UpdateExpression="ADD #count :one, #today :one",
            )["Attributes"]
        except condition_failed:
            pass

        # Only the first request of a new day resets the daily count.
        try:
            return table.update_item(
                **update,
                ConditionExpression="attribute_not_exists(#day) OR #day < :day",
                UpdateExpression="SET #day = :day, #today = :one ADD #count :one",
            )["Attributes"]
        except condition_failed:
            # Another request rolled the date forward. Retry with the current date.
            continue

    raise RuntimeError("The visitor counter date could not be updated.")


def lambda_handler(event, context):
    counts = increment_visits()
    return {
        "statusCode": 200,
        "headers": {
            "Content-Type": "application/json",
            "Cache-Control": "no-store",
        },
        "body": json.dumps({
            "count": int(counts["count"]),
            "today": int(counts["today_count"]),
        }),
    }
