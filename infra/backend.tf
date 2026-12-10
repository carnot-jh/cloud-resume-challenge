terraform {
  backend "s3" {
    bucket       = "jinho-cloud-resume-challenge-tfstate-931088071092"
    key          = "cloud-resume/terraform.tfstate"
    region       = "ap-northeast-2"
    profile      = "cloud-resume-challenge"
    encrypt      = true
    use_lockfile = true
  }
}