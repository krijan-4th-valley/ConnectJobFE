import { API, Auth } from "aws-amplify";
import * as mutations from "~/graphql/mutations";
import { isNil } from "ramda";

const getAuthMode = async () => {
  let authMode = "AWS_IAM";
  let subId = null;
  try {
    const user = await Auth.currentAuthenticatedUser();
    if (user) {
      authMode = "AMAZON_COGNITO_USER_POOLS";
      subId = user.attributes.sub; // Store the user's sub ID
    }
  } catch (err) {
    console.debug("No authenticated user, using default auth mode");
  }
  return { authMode, subId };
};
