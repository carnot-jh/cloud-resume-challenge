resource "aws_dynamodb_table" "visitors" {
  name         = "cloud-resume-challenge-visitors"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"

  attribute {
    name = "id"
    type = "S"
  }

  lifecycle {
    prevent_destroy = true
  }
}

resource "aws_apigatewayv2_api" "counter" {
  name          = "cloud-resume-challenge-api"
  protocol_type = "HTTP"

  cors_configuration {
    allow_credentials = false
    allow_methods     = ["POST"]
    allow_origins = [
      "https://jhcloud.co.kr",
      "https://www.jhcloud.co.kr",
    ]
    max_age = 0
  }
}

resource "aws_apigatewayv2_integration" "counter" {
  api_id                 = aws_apigatewayv2_api.counter.id
  integration_type       = "AWS_PROXY"
  integration_method     = "POST"
  integration_uri        = "arn:aws:lambda:ap-northeast-2:931088071092:function:cloud-resume-challenge-counter"
  connection_type        = "INTERNET"
  payload_format_version = "2.0"
  timeout_milliseconds   = 30000
}

resource "aws_apigatewayv2_route" "visits" {
  api_id             = aws_apigatewayv2_api.counter.id
  route_key          = "POST /visits"
  authorization_type = "NONE"
  api_key_required   = false
  target             = "integrations/${aws_apigatewayv2_integration.counter.id}"
}

resource "aws_apigatewayv2_stage" "default" {
  api_id      = aws_apigatewayv2_api.counter.id
  name        = "$default"
  auto_deploy = true

  default_route_settings {
    detailed_metrics_enabled = false
  }
}