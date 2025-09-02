import * as queries from "~/graphql/queries";
import { API, Auth } from "aws-amplify";
import { getAuthMode } from "./getdata";

export const searchJobOrder = async (
  parentOrderId,
  filters = [],
  fields,
  count = 10,
  start = 0
) => {
  const whereConditions = createWhereCondition(parentOrderId, filters);
  const authMode = await getAuthMode();
  // console.log("searchJobOrder.. ", { parentOrderId, filters });

  // let authMode = "AWS_IAM";
  // try {
  //   const user = await Auth.currentAuthenticatedUser();
  //   if (!isNil(user)) authMode = "AMAZON_COGNITO_USER_POOLS";
  // } catch (err) {}
  // console.log("searchJobOrder.. ", { BhRestToken, authMode });
  try {
    const res = await API.graphql({
      query: queries.listJobOrder,
      variables: {
        BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
        fields: fields,
        where: whereConditions,
        count: count,
      },
      authMode,
    });
    return res;
  } catch (error) {
    return Promise.reject(error);
  }
  // let result = { ...jobFairDataResponse };
  // result.data.map((item) => {
  //   item.clientCorporation.pictureURL = company.pictureURL;
  //   item.clientCorporation.companyURL = company.companyURL;
  //   item.clientCorporation.name = company.name;
  //   // item.clientCorporation.companyDescription = company.companyDescription;
  // });
  // const resultLength = result.data.length;
  // const data = result.data.slice(start, Math.min(resultLength, start + count));
  // return { ...result, data };
};

export const getJobOrder = async ({ id, fields }) => {
  const authMode = await getAuthMode();

  try {
    const res = await API.graphql({
      query: queries.getJobOrder,
      variables: {
        BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
        fields: fields,
        id: id.toString(),
        // },
      },
      authMode,
    });
    return res;
  } catch (error) {
    return Promise.reject(error);
  }
};

/** should read mapping https://docs.google.com/spreadsheets/d/1B9o0kl0-u0SNoCV6tOTHwQTUQfNarAE-AcYxsuyiSnI/edit#gid=1809744564 */
export const createWhereCondition = (parentOrderId, filters) => {
  let conditions = [];
  let inLogicalORGroup = false; // Flag to track if currently in logical OR group
  let logicalORGroupOpened = false; // Flag to track if logical OR group is opened
  if (parentOrderId) {
    conditions.push(`customText7='${parentOrderId}'`);
  }
  if (filters && filters.length > 0) {
    filters.forEach(({ key, value, operation, logicalOR }, index) => {
      if (index > 0) {
        // If not the first condition, add 'AND' or 'OR' depending on the logicalOR flag
        conditions.push(inLogicalORGroup ? "OR" : "AND");
      }
      if (logicalOR) {
        // If logicalOR is true, start a new logical OR group
        if (!logicalORGroupOpened) {
          conditions.push("(");
          logicalORGroupOpened = true;
        }
        inLogicalORGroup = true;
      }
      if (operation === undefined) {
        if (Array.isArray(value)) {
          let stringData = "";
          value.forEach((dataValue, idx) => {
            const dataValueQuery =
              typeof dataValue === "string" ? `'${dataValue}'` : dataValue;
            if (idx === 0) {
              stringData += `${key}=${dataValueQuery}`;
            } else {
              stringData += ` OR ${key}=${dataValueQuery}`;
            }
          });
          conditions.push(stringData);
        } else {
          const dataValueQuery =
            typeof value === "string" ? `'${value}'` : value;
          conditions.push(`${key}=${dataValueQuery}`);
        }
      } else {
        const dataValueQuery = value
          ? typeof value === "string"
            ? `'${value}'`
            : value
          : "";
        conditions.push(`${key}${operation}${dataValueQuery}`);
      }
      if (!logicalOR && inLogicalORGroup) {
        // If logicalOR is false and in a logical OR group, close the group
        conditions.push(")");
        logicalORGroupOpened = false;
        inLogicalORGroup = false;
      }
    });
  }
  let whereConditions = conditions.join(" ");
  return whereConditions;
};
