import { API, Auth } from "aws-amplify";
import * as queries from "~/graphql/queries";
import * as mutations from "~/graphql/mutations";
import { isNil } from "ramda";

// Function to get the appropriate auth mode
export const getAuthMode = async () => {
  let authMode = "AWS_IAM";
  try {
    const user = await Auth.currentAuthenticatedUser();
    if (!isNil(user)) authMode = "AMAZON_COGNITO_USER_POOLS";
  } catch (err) {
    console.log("getAuthMode error", err);
  }
  return authMode;
};

export const getCandidateID = async ({ fields }) => {
  try {
    const authMode = await getAuthMode();
    const sub = await Auth.currentUserPoolUser();
    const candidateID = await API.graphql({
      query: queries.getCandidateBySub,
      variables: {
        // params: { corpToken: `${process.env.NEXT_PUBLIC_BULlHORN_CORPTOKEN}` },
        // query: {
        BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
        // userPoolSub: sub.attributes.sub,
        fields: fields,
        // },
      },
      authMode,
    });
    return candidateID;
  } catch (error) {
    return Promise.reject(error);
  }
};

export const getCandidateData = async (id, fields) => {
  try {
    const authMode = await getAuthMode();
    const candidate = await API.graphql({
      query: queries.getCandidate,
      variables: {
        params: {
          id: id,
          corpToken: `${process.env.NEXT_PUBLIC_BULlHORN_CORPTOKEN}`,
        },
        query: {
          BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
          fields: fields,
        },
      },
      authMode,
    });
    return candidate;
  } catch (error) {
    return Promise.reject(error);
  }
};

export const getListJobSubmission = async (
  where,
  fields = "",
  count = 10,
  orderBy = "id"
) => {
  try {
    const authMode = await getAuthMode();
    const user = await Auth.currentAuthenticatedUser();
    const subId = user.attributes.sub;
    const listJobSubmission = await API.graphql({
      query: queries.listJobSubmission,
      variables: {
        where: where,
        BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
        fields: fields,
        count: count,
        orderBy: orderBy,
        subId: subId,
      },
      authMode,
    });
    return listJobSubmission;
  } catch (error) {
    return Promise.reject(error);
  }
};

export const getListOptionsMasterDb = async (types, lang) => {
  try {
    const authMode = await getAuthMode();
    const listOptionsMasterDb = await API.graphql({
      query: queries.listOptionsMasterDb,
      variables: { types: types, lang: lang },
      authMode,
    });
    return listOptionsMasterDb;
  } catch (error) {
    return Promise.reject(error);
  }
};

export const getListEntityFiles = async ({
  entityId,
  entityType,
  fileType,
}) => {
  try {
    const authMode = await getAuthMode();
    let subId = null;

    try {
      const user = await Auth.currentAuthenticatedUser();
      if (user) {
        subId = user.attributes.sub;
      }
    } catch (authError) {
      // User is not authenticated, subId remains null
      console.log("No authenticated user, proceeding with null subID");
    }

    const res = await API.graphql({
      query: queries.listEntityFiles,
      variables: {
        BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
        entityId,
        entityType,
        fileType,
        subID: subId, // Will be null if no user
      },
      authMode,
    });
    // TODO: Hard code URL, need to be replace!
    const urls = {};
    const listfiles = [];
    const id = [];
    const name = [];
    const PREVIEW_LINK =
      "https://rest60.bullhornstaffing.com/rest-services/7v1s40/services/File/preview/";
    res.data.listEntityFiles.forEach((file) => {
      if (file.contentType === "image") {
        switch (file.type) {
          case "[image]image1":
            urls.image1 = `data:image/png;base64,${file.fileContent}`;
            id.jobId = entityId;
            break;
          case "[image]Fair image":
            urls.fair_image = `data:image/png;base64,${file.fileContent}`;
            break;
          case "[image]Selection Process":
            urls.selection_process = `data:image/png;base64,${file.fileContent}`;
            break;
          case "[image]company logo":
            urls.company_logo = `data:image/png;base64,${file.fileContent}`;
            break;
          default:
            listfiles.push(`data:image/png;base64,${file.fileContent}`);
          // default:
          //   listfiles.push(
          //     `${PREVIEW_LINK}${file.name.replace(
          //       / |_/g,
          //       ""
          //     )}?entityType=JobOrder&id=${file.id}&entityId=${entityId}`
          //   );
        }
      } else if (file.contentType === "application") {
        switch (file.type) {
          case "JP Resume":
            listfiles.push(
              `data:application/octet-stream;base64,${file.fileContent}`
            );
            id.push(file.id);
            name.push(file.name);
            break;
          case "EN Resume":
            listfiles.push(
              `data:application/octet-stream;base64,${file.fileContent}`
            );
            id.push(file.id);
            name.push(file.name);
            break;
          case "ZH Resume":
            listfiles.push(
              `data:application/octet-stream;base64,${file.fileContent}`
            );
            id.push(file.id);
            name.push(file.name);
            break;
        }
      }
    });
    urls.listfiles = listfiles;
    urls.id = id;
    urls.name = name;
    return urls;
  } catch (error) {
    console.log(error);
    return Promise.reject(error);
  }
};

export const updateCandidate = async (candidateId, data) => {
  try {
    const authMode = await getAuthMode();
    const res = await API.graphql({
      query: mutations.updateCandidate,
      variables: {
        params: candidateId,
        query: { BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}` },
        body: { lastName: data },
      },
      authMode,
    });
    return res;
  } catch (error) {
    return Promise.reject(error);
  }
};

export const getSearchJobs = async (
  query = "",
  fields = "",
  count = 900,
  start = 0
) => {
  const defaultFields =
    "benefits,customText1,customText5,customText6,customText7,customText8,customText9,customText10,customText12,customText13,customText18,customText19,customText20,customText21,customText22,customText23,customText24,customText25,customText40,customTextBlock1,customTextBlock2,customTextBlock3,customTextBlock4,customTextBlock5,dateAdded,dateEnd,description,employmentType,id,isOpen,skills,startDate,title,travelRequirements,salary";
  const searchQuery = query
    ? `isOpen:true AND title:"${query}"`
    : "isOpen:true";
  try {
    const authMode = await getAuthMode();
    const listJobSearch = await API.graphql({
      query: queries.searchJobOrder,
      variables: {
        where: searchQuery,
        BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
        fields: fields ? fields : defaultFields,
        count: count,
      },
      authMode,
    });
    return listJobSearch;
  } catch (error) {
    return Promise.reject(error);
  }
};
