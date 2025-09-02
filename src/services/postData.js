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

export const putFile = async (entityId, entityType, data) => {
  try {
    const { authMode, subId } = await getAuthMode();
    const res = await API.graphql({
      query: mutations.putFile,
      variables: {
        BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
        entityId: entityId,
        entityType: entityType,
        data: data,
        subID: subId,
      },
      authMode,
    });
    return res;
  } catch (error) {
    return Promise.reject(error);
  }
};

export const putFilePhnxDb = async (
  guid,
  fileTypeId,
  fileName,
  fileContent
) => {
  try {
    const { authMode, subId } = await getAuthMode();
    // Make the GrpakhQL API call
    const res = await API.graphql({
      query: mutations.putFilePhnxDb,
      variables: {
        guid: guid,
        fileTypeId: fileTypeId,
        fileName: fileName,
        fileContent: fileContent,
        subID: subId,
      },
      authMode,
    });
    return res;
  } catch (error) {
    return Promise.reject(error);
  }
};

export const deletePreFile = async ({ entityId, entityType, fileId }) => {
  try {
    const { authMode, subId } = await getAuthMode();
    const res = await API.graphql({
      query: mutations.deleteFile,
      variables: {
        BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
        entityId: entityId,
        entityType: entityType,
        fileId: fileId,
      },
      authMode,
    });
    return res;
  } catch (error) {
    return Promise.reject(error);
  }
};

export const deletePreFilePhnxDb = async ({ guid, fileTypeId }) => {
  try {
    const { authMode, subId } = await getAuthMode();
    const res = await API.graphql({
      query: mutations.deleteFilePhnxDb,
      variables: { guid: guid, fileTypeId: fileTypeId, subID: subId },
      authMode,
    });
    return res;
  } catch (error) {
    return Promise.reject(error);
  }
};

export const createJobSubmission = async (data) => {
  try {
    const { authMode, subId } = await getAuthMode();
    const res = await API.graphql({
      query: mutations.createJobSubmission,
      variables: {
        BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
        data: data,
        subID: subId,
      },
      authMode,
    });
    return res;
  } catch (error) {
    return Promise.reject(error);
  }
};
