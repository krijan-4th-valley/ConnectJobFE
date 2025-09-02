#!/bin/bash
aws --profile smart-idea ecs create-service \
    --cli-input-json file://aws/dev/ecs-service-dev.json

#   If get Error The target group with target Group Arn ... does not have an associated load balancer
#   Please change the target group between two under target group.
#   "targetGroupArn": "arn:aws:elasticloadbalancing:ap-northeast-1:233919452529:targetgroup/tg-milize-free-1/1978b1e219f2e784",
#   "targetGroupArn": "arn:aws:elasticloadbalancing:ap-northeast-1:233919452529:targetgroup/tg-milize-free-2/28127105ae82313d",