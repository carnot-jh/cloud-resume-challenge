resource "aws_lambda_function" "counter" {
  function_name = "cloud-resume-challenge-counter"
  role          = aws_iam_role.counter.arn

  filename      = "${path.module}/../backend/artifacts/counter.zip"
  runtime       = "python3.13"
  handler       = "lambda_function.lambda_handler"
  architectures = ["x86_64"]
  memory_size   = 128
  timeout       = 3

  ephemeral_storage {
    size = 512
  }

  tracing_config {
    mode = "PassThrough"
  }

  logging_config {
    log_format = "Text"
    log_group  = "/aws/lambda/cloud-resume-challenge-counter"
  }

  lifecycle {
    ignore_changes = [
      filename,
      source_code_hash,
      publish
    ]
  }

  depends_on = [
    aws_iam_role_policy_attachment.counter_logs,
    aws_iam_role_policy.counter_visits
  ]
}