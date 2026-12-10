import {
  to = aws_lambda_permission.api_counter
  id = "cloud-resume-challenge-counter/fb45a9b0-05bb-50f9-947f-28e87343a48a"
}

import {
  to = aws_cloudwatch_log_group.counter
  id = "/aws/lambda/cloud-resume-challenge-counter"
}

import {
  to = aws_s3_bucket.site
  id = "jinho-cloud-resume-challenge-site"
}

import {
  to = aws_cloudfront_origin_access_control.site
  id = "E11JSRNDLFLDX0"
}

import {
  to = aws_cloudfront_function.meetup
  id = "meetup-url-rewrite"
}