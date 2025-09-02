// import Cookie from "js-cookie";
// import { API, Auth } from "aws-amplify";
// import * as queries from "~/graphql/queries";
// import { bhSessionCookieName } from "~/utils/constanst";
// import { isNil } from "ramda";

// // Helper function to check if the token is about to expire
// const isTokenAboutToExpire = (expiryTime) => {
//   const bufferTime = 5 * 60 * 1000; // 5 minutes buffer time
//   return new Date(expiryTime) - new Date() <= bufferTime;
// };

// export const getBhSessionToken = async (
//   paramsPath = `/${process.env.NEXT_PUBLIC_BULlHORN_PATH}/`
// ) => {
//   try {
//     let authMode = "AWS_IAM";
//     try {
//       const user = await Auth.currentAuthenticatedUser();
//       if (!isNil(user)) authMode = "AMAZON_COGNITO_USER_POOLS";
//     } catch (err) {}

//     // Check if the token exists and is not about to expire
//     const token = Cookie.get(bhSessionCookieName);
//     const tokenExpiry = Cookie.get(`${bhSessionCookieName}_expiry`);

//     if (token && tokenExpiry && !isTokenAboutToExpire(tokenExpiry)) {
//       console.log("Using existing token");
//       return { BhRestToken: token, authMode };
//     }

//     // Token is expired or about to expire, fetch a new one
//     console.log("Fetching new token");
//     const bhSession = await API.graphql({
//       query: queries.getBhSession,
//       variables: { paramsPath: paramsPath },
//       authMode,
//     });

//     // Set the new token and its expiry time
//     const timeout = new Date(new Date().getTime() + 9.5 * 60 * 1000); // 9.5 minutes
//     Cookie.set(bhSessionCookieName, bhSession.data.getBhSession.BhRestToken, {
//       expires: timeout,
//     });
//     Cookie.set(`${bhSessionCookieName}_expiry`, timeout.toISOString(), {
//       expires: timeout,
//     });

//     return { BhRestToken: bhSession.data.getBhSession.BhRestToken, authMode };
//   } catch (error) {
//     console.log("getBhSessionToken... has error:", error);
//     clearBhSession();
//     throw error; // Re-throw the error to handle it in the calling function
//   }
// };

// export const clearBhSession = () => {
//   Cookie.remove(bhSessionCookieName);
//   Cookie.remove(`${bhSessionCookieName}_expiry`);
//   console.log("Session cookie and expiry cleared.");
// };