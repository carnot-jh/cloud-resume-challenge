resource "aws_iam_role" "counter" {
  name                 = "cloud-resume-challenge-counter-role-k8bi1ch6"
  path                 = "/service-role/"
  max_session_duration = 3600

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Service = "lambda.amazonaws.com" }
      Action    = "sts:AssumeRole"
    }]
  })
}

resource "aws_iam_policy" "counter_logs" {
  name = "AWSLambdaBasicExecutionRole-8c080953-c48e-4cc4-8db2-c36194563156"
  path = "/service-role/"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect   = "Allow"
        Action   = "logs:CreateLogGroup"
        Resource = "arn:aws:logs:ap-northeast-2:931088071092:*"
      },
      {
        Effect = "Allow"
        Action = [
          "logs:CreateLogStream",
          "logs:PutLogEvents"
        ]
        Resource = [
          "arn:aws:logs:ap-northeast-2:931088071092:log-group:/aws/lambda/cloud-resume-challenge-counter:*"
        ]
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "counter_logs" {
  role       = aws_iam_role.counter.name
  policy_arn = aws_iam_policy.counter_logs.arn
}

resource "aws_iam_role_policy" "counter_visits" {
  name = "UpdateVisitorCount"
  role = aws_iam_role.counter.name

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect   = "Allow"
      Action   = "dynamodb:UpdateItem"
      Resource = aws_dynamodb_table.visitors.arn
    }]
  })
}
