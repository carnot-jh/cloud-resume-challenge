# API Gateway가 Lambda를 호출할 권한
resource "aws_lambda_permission" "api_counter" {
  statement_id  = "fb45a9b0-05bb-50f9-947f-28e87343a48a"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.counter.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.counter.execution_arn}/*/*/visits"
}

# 기존 Lambda 로그 그룹: 보관 기한 없음
resource "aws_cloudwatch_log_group" "counter" {
  name              = "/aws/lambda/cloud-resume-challenge-counter"
  retention_in_days = 0
  log_group_class   = "STANDARD"
}

# 사이트 파일 저장 버킷
resource "aws_s3_bucket" "site" {
  bucket = "jinho-cloud-resume-challenge-site"

  lifecycle {
    prevent_destroy = true
  }
}

# CloudFront가 비공개 S3에 접근하는 설정
resource "aws_cloudfront_origin_access_control" "site" {
  name = "oac-jinho-cloud-resume-challenge-site.s3.ap-northeas-mw5owd7f79k"

  description                       = "Created by CloudFront"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

resource "aws_cloudfront_function" "meetup" {
  name    = "meetup-url-rewrite"
  runtime = "cloudfront-js-2.0"
  comment = "Clean page URLs with meetup alias"
  publish = true
  code    = file("${path.module}/meetup-url-rewrite.js")
}