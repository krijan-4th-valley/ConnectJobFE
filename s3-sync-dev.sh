#!/bin/bash

S3BUCKETNAME=connect-job
aws s3 --profile smart-idea sync public/ s3://$S3BUCKETNAME --cache-control max-age=604800,public