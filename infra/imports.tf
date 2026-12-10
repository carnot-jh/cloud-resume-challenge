import {
  to = aws_dynamodb_table.visitors
  id = "cloud-resume-challenge-visitors"
}

import {
  to = aws_apigatewayv2_api.counter
  id = "4409xwk3ek"
}

import {
  to = aws_apigatewayv2_integration.counter
  id = "4409xwk3ek/pvas8gv"
}

import {
  to = aws_apigatewayv2_route.visits
  id = "4409xwk3ek/6r7k0t7"
}

import {
  to = aws_apigatewayv2_stage.default
  id = "4409xwk3ek/$default"
}