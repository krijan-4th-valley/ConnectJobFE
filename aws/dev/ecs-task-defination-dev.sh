#!/bin/bash
aws --profile smart-idea ecs register-task-definition \
    --cli-input-json file://aws/dev/ecs-task-defination-dev.json