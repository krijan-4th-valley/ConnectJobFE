import { API, Auth } from "aws-amplify";
import * as queries from "~/graphql/queries";

const getAuthMode = async () => {
  let authMode = "AWS_IAM";
  let subId = null;
  let BhRestToken = null;
  try {
    const user = await Auth.currentAuthenticatedUser();
    if (user) {
      authMode = "AMAZON_COGNITO_USER_POOLS";
      subId = user.attributes.sub;
      // BhRestToken might be stored in user attributes or needs to be fetched
      BhRestToken = user.attributes.sub; // Using sub as BhRestToken for now
    }
  } catch (err) {
    console.debug("No authenticated user, using default auth mode");
  }
  return { authMode, subId, BhRestToken };
};

export const getCandidateData = async (id, fields = "") => {
  try {
    const { authMode, BhRestToken } = await getAuthMode();
    const result = await API.graphql({
      query: queries.getCandidate,
      variables: {
        BhRestToken,
        fields,
        id,
      },
      authMode,
    });
    return result;
  } catch (error) {
    console.error("Error in getCandidateData:", error);
    throw error;
  }
};

export const getListEntityFiles = async ({
  entityType,
  entityId,
  fileType = "*",
  subID = null,
}) => {
  try {
    const { authMode, BhRestToken, subId } = await getAuthMode();
    const result = await API.graphql({
      query: queries.listEntityFiles,
      variables: {
        BhRestToken,
        entityType,
        entityId,
        fileType,
        subID: subID || subId,
      },
      authMode,
    });
    return result;
  } catch (error) {
    console.error("Error in getListEntityFiles:", error);
    throw error;
  }
};

export const getListJobSubmission = async (
  where,
  fields = "",
  count = null
) => {
  try {
    const { authMode, BhRestToken, subId } = await getAuthMode();
    const result = await API.graphql({
      query: queries.listJobSubmission,
      variables: {
        BhRestToken,
        fields,
        where,
        count,
        subId,
        orderBy: "-dateAdded", // Default order by date descending
      },
      authMode,
    });
    return result;
  } catch (error) {
    console.error("Error in getListJobSubmission:", error);
    throw error;
  }
};

export const getSearchJobs = async (searchQuery, where = null, count = 50) => {
  try {
    const { authMode, BhRestToken } = await getAuthMode();

    // Build the where clause for search
    let searchWhere = where;
    if (searchQuery && !where) {
      searchWhere = `title:'${searchQuery}*' OR description:'${searchQuery}*'`;
    }

    const result = await API.graphql({
      query: queries.searchJobOrder,
      variables: {
        BhRestToken,
        where: searchWhere || "isOpen:true",
        fields:
          "id,title,description,customText6,customText7,employmentType,startDate,dateEnd,customText1,customText10,customText18,customText19,customTextBlock3,benefits,customTextBlock5,travelRequirements,customText15,customText8,customText9,customText12,customText13,customText25,customText21,customText24,customText40,customText20,customText22,customText23",
        orderBy: "-dateAdded",
        count,
      },
      authMode,
    });
    return result;
  } catch (error) {
    console.error("Error in getSearchJobs:", error);
    throw error;
  }
};

export const getListOptionsMasterDb = async (types, lang = "EN") => {
  try {
    const { authMode } = await getAuthMode();
    const result = await API.graphql({
      query: queries.listOptionsMasterDb,
      variables: {
        types,
        lang,
      },
      authMode,
    });
    return result;
  } catch (error) {
    console.error("Error in getListOptionsMasterDb:", error);
    throw error;
  }
};

// Additional helper function for job orders
export const getJobOrder = async ({ id, fields }) => {
  try {
    const { authMode, BhRestToken } = await getAuthMode();
    const result = await API.graphql({
      query: queries.getJobOrder,
      variables: {
        BhRestToken,
        fields,
        id,
      },
      authMode,
    });
    return result;
  } catch (error) {
    console.error("Error in getJobOrder:", error);
    throw error;
  }
};

export const listJobOrder = async ({ where, fields, orderBy, count }) => {
  try {
    const { authMode, BhRestToken } = await getAuthMode();
    const result = await API.graphql({
      query: queries.listJobOrder,
      variables: {
        BhRestToken,
        where,
        fields,
        orderBy,
        count,
      },
      authMode,
    });
    return result;
  } catch (error) {
    console.error("Error in listJobOrder:", error);
    throw error;
  }
};
