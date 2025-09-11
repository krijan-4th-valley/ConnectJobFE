"use client";

import { Amplify } from "aws-amplify";

// AWS Amplify Configuration
const awsExports = {
  aws_project_region: "ap-southeast-1",
  aws_appsync_graphqlEndpoint:
    "https://k55m7xyqwjfdbepy7ogop2x4la.appsync-api.ap-southeast-1.amazonaws.com/graphql",
  aws_appsync_region: "ap-southeast-1",
  aws_appsync_authenticationType: "AMAZON_COGNITO_USER_POOLS",
  aws_cognito_identity_pool_id:
    "ap-southeast-1:e79e63e4-4c04-4f86-a8c6-f49952f63805",
  aws_cognito_region: "ap-southeast-1",
  aws_user_pools_id: "ap-southeast-1_LxJuFNByb",
  aws_user_pools_web_client_id: "7s27s77akno5c847uisg0pecdp",
  oauth: {
    domain: "saviour-795327387636.auth.ap-southeast-1.amazoncognito.com",
  },
  aws_cognito_username_attributes: ["EMAIL"],
  aws_cognito_social_providers: [],
  aws_cognito_signup_attributes: ["EMAIL"],
  aws_cognito_mfa_configuration: "OFF",
  aws_cognito_mfa_types: [],
  aws_cognito_password_protection_settings: {
    passwordPolicyMinLength: 8,
    passwordPolicyCharacters: [
      "REQUIRES_LOWERCASE",
      "REQUIRES_UPPERCASE",
      "REQUIRES_NUMBERS",
    ],
  },
  aws_cognito_verification_mechanisms: ["EMAIL"],
  aws_user_files_s3_bucket: "phnxdr193616-stgphnx",
  aws_user_files_s3_bucket_region: "ap-southeast-1",
};

// Configure Amplify
Amplify.configure(awsExports);

console.log("Amplify configured with:", awsExports);

export default Amplify;
