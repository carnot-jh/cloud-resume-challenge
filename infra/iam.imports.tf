import {
  to = aws_iam_role.counter
  id = "cloud-resume-challenge-counter-role-k8bi1ch6"
}

import {
  to = aws_iam_policy.counter_logs
  id = "arn:aws:iam::931088071092:policy/service-role/AWSLambdaBasicExecutionRole-8c080953-c48e-4cc4-8db2-c36194563156"
}

import {
  to = aws_iam_role_policy_attachment.counter_logs
  id = "cloud-resume-challenge-counter-role-k8bi1ch6/arn:aws:iam::931088071092:policy/service-role/AWSLambdaBasicExecutionRole-8c080953-c48e-4cc4-8db2-c36194563156"
}

import {
  to = aws_iam_role_policy.counter_visits
  id = "cloud-resume-challenge-counter-role-k8bi1ch6:UpdateVisitorCount"
}