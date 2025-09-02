import { API, Auth } from "aws-amplify";
import { useRouter } from "next/navigation";
import * as R from "ramda";
import { useCallback, useEffect, useState } from "react";
import UserContext from "~/context/UserContext";
import {
  createCandidateBH,
  createCandidatePhnxDb,
  updateCandOnboardingStatus,
  updateCandidate,
  updateCandidatePhnxDb,
} from "~/graphql/mutations";
import {
  getCandLoginData,
  getCandOnboardingStatus,
  getCandidateBySub,
  isCandidateExists,
} from "~/graphql/queries";
// import { getBhSessionToken } from "~/services/bhSesion";
import transferCandidate from "./transferCandidate";
import transferCandidatePhnxDb from "./transferCandidatePhnxDb";
import transferFieldForm from "./transferFieldForm";

const withAuth = (
  WrappedComponent,
  requiredLogin = false,
  userAttributes = false
) => {
  return (props) => {
    const [guid, setGuid] = useState("");
    const [attributes, setAttributes] = useState({});
    const [signedIn, setSignedIn] = useState(false);
    const [isProcessing, setIsProcessing] = useState(null);

    const router = useRouter();
    const asPath = router.asPath;

    const checkUser = useCallback(async () => {
      try {
        setIsProcessing(true);
        const user = await Auth.currentAuthenticatedUser();
        if (user) {
          setSignedIn(true);
          setIsProcessing(false);
          getGuid();
          userAttributes && getAttributes();
        } else if (requiredLogin) {
          // router.push("/?showModal=signUp");
          if (
            router.query.selected == "midcareer" ||
            router.query.selected == "junior"
          ) {
            router.push({
              pathname: "/",
              query: {
                showModal: "signUp",
                ref: "select-category",
              },
            });
          } else if (
            router.asPath == "/profile?path=workexperience" ||
            router.asPath == "/profile?path=education" ||
            router.asPath == "/profile?path=general" ||
            router.asPath == "/profile?path=jobpreferences"
          ) {
            router.push({
              pathname: "/",
              query: {
                showModal: "signUp",
                ref: "/profile",
              },
            });
          } else {
            router.push({
              pathname: "/",
              query: {
                showModal: "signUp",
                ref: asPath,
              },
            });
          }
          localStorage.removeItem("guid");
          localStorage.removeItem("onboarding");
          localStorage.removeItem("dormant");
        }
      } catch (err) {
        if (requiredLogin) {
          // router.push("/?showModal=signUp");
          if (
            router.query.selected == "midcareer" ||
            router.query.selected == "junior"
          ) {
            router.push({
              pathname: "/",
              query: {
                showModal: "signUp",
                ref: "select-category",
              },
            });
          } else if (
            router.asPath == "/profile?path=workexperience" ||
            router.asPath == "/profile?path=education" ||
            router.asPath == "/profile?path=general" ||
            router.asPath == "/profile?path=jobpreferences"
          ) {
            router.push({
              pathname: "/",
              query: {
                showModal: "signUp",
                ref: "/profile",
              },
            });
          } else {
            router.push({
              pathname: "/",
              query: {
                showModal: "signUp",
                ref: asPath,
              },
            });
          }
          localStorage.removeItem("guid");
          localStorage.removeItem("onboarding");
          localStorage.removeItem("dormant");
        }
        setSignedIn(false);
        setIsProcessing(false);
        console.log("withAuth... err: ", err);
      }
    }, []);

    const getGuid = () => {
      setGuid(localStorage.getItem("guid") || "");
      return localStorage.getItem("guid");
    };
    const getCandidateLoginData = useCallback(async () => {
      try {
        const user = await Auth.currentAuthenticatedUser();
        if (!user) return;
        const subId = user.attributes.sub;
        const result = await API.graphql({
          query: getCandLoginData,
          variables: {
            subId: subId,
          },
        });
        if (result) {
          localStorage.setItem("guid", result.data.getCandLoginData.guid);
          localStorage.setItem(
            "dormant",
            result?.data.getCandLoginData?.is_dormant
          );
          localStorage.setItem(
            "onboarding",
            result?.data.getCandLoginData?.is_onboarded
          );
        }
      } catch (error) {
        console.log("getCanditateLoginData... error...", error);
      }
    }, []);
    const isCandidateExistsPhnxDB = useCallback(async () => {
      try {
        const guid = await getGuid();
        const isCandidate = await API.graphql({
          query: isCandidateExists,
          variables: {
            guid: guid,
          },
        });

        if (isCandidate?.data?.isCandidateExists?.isExists) {
          return true;
        } else {
          return false;
        }
      } catch (error) {
        console.log("isCandidateExists... error...", error);
      }
    }, []);

    const getAttributes = useCallback(async () => {
      try {
        const user = await Auth.currentAuthenticatedUser();
        if (!user) return;

        const id = user.attributes.sub;
        const resAttributes = await API.graphql({
          query: getCandidateBySub,
          variables: {
            BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
            fields:
              "id, middleName, customInt3, firstName, lastName, customText9, gender, dateOfBirth, degreeList, email, email2, mobile, customText6, customText8, customText10, customTextBlock2, occupation, employeeType, customText20, customText1, customText7, customDate1, employmentPreference, customText17, customText31, customText40, customInt10, customInt4, customInt5, customInt11, customTextBlock9, customTextBlock8, customText25, name, customText24, salary, salaryLow, customText12, customTextBlock7, customText27, customText16, customText33, customText4, customText23, dateAvailable, customText37, customText11, type, customText28, customTextBlock5, customTextBlock6, customTextBlock4, customText36, customText34, customText26, customText19, customText15, customText3, customText32, customTextBlock10, customTextBlock1, companyName, customText21, customText22, customInt6",
          },
        });

        if (
          !R.isEmpty(resAttributes?.data?.getCandidateBySub) &&
          !R.isNil(resAttributes?.data?.getCandidateBySub)
        ) {
          const valueCandidate = R.head(resAttributes?.data?.getCandidateBySub);
          const valueField = transferFieldForm(valueCandidate);
          setAttributes({ ...attributes, ...valueField });
          return valueField;
        }
      } catch (err) {
        console.log("getAttributes... error...", err);
        throw err; // Re-throw the error to handle it in the calling function
      }
    }, []);

    // If didn't get id from calling getCandidateBySub
    const getCandidateId = useCallback(async () => {
      try {
        const user = await Auth.currentAuthenticatedUser();
        if (!user) return;

        const id = user.attributes.sub;
        const email = user.attributes.email;
        const getCandidateIdAttributes = await API.graphql({
          query: createCandidateBH,
          variables: {
            BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
            email: email,
            subID: id,
          },
        });
        return getCandidateIdAttributes?.data?.createCandidateBH;
      } catch (err) {
        console.log("createCandidateBH... error...", err);
      }
    }, []);

    const getId = async () => {
      try {
        const attributesResponse = await getAttributes();
        let id = attributesResponse?.id;

        if (!id) {
          const candidateIdResponse = await getCandidateId();
          id = candidateIdResponse?.id;
        }

        return id;
      } catch (err) {
        console.log("Error fetching id:", err);
        throw err;
      }
    };

    const insertAttributes = async (id, memberInfo, dormant = false) => {
      try {
        const data = transferCandidate(memberInfo, false);
        const dataPhnxDb = transferCandidatePhnxDb(memberInfo, false);

        const user = await Auth.currentAuthenticatedUser();

        if (user) {
          const dataString = JSON.stringify(data);
          const subId = user.attributes.sub;

          const resAttributes = await API.graphql({
            query: updateCandidate,
            variables: {
              BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
              candidateId: id,
              data: dataString,
              subID: subId,
            },
          });

          const guid = await getGuid();

          const resAttributesPhnxDb = await API.graphql({
            query: createCandidatePhnxDb,
            variables: {
              guid: guid,
              subID: subId,
              data: R.toString(dataPhnxDb),
              dormant: dormant,
            },
          });

          await updateOnboardingStatus(guid);

          localStorage.setItem("onboarding", true);
          console.log(
            "insertAttributes...",
            resAttributes,
            resAttributesPhnxDb
          );

          return resAttributes;
        }
      } catch (err) {
        console.log("insertAttributesWithId... error...", err);
        return Promise.reject(err);
      }
    };

    const updateAttributes = useCallback(
      async (memberInfo) => {
        try {
          const data = transferCandidate(memberInfo, false);
          const dataPhnxDb = transferCandidatePhnxDb(memberInfo, false);
          const user = await Auth.currentAuthenticatedUser();

          if (user) {
            const id = attributes?.id;
            const subId = user.attributes.sub;
            const dataString = JSON.stringify(data);

            const resAttributes = await API.graphql({
              query: updateCandidate,
              variables: {
                BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
                candidateId: id,
                data: dataString,
                subID: subId,
              },
            });

            const guid = await getGuid();
            const resAttributesPhnxDb = await API.graphql({
              query: updateCandidatePhnxDb,
              variables: {
                guid: guid,
                data: R.toString(dataPhnxDb),
                subID: subId,
              },
            });

            return resAttributes;
          }
        } catch (err) {
          console.log("updateAttributes... error...", err);
          return Promise.reject(err);
        }
      },
      [JSON.stringify(attributes)]
    );

    const updateCategoryStatusAttributes = useCallback(
      async (memberInfo) => {
        try {
          const data = transferCandidate(memberInfo, false);
          const user = await Auth.currentAuthenticatedUser();
          const dataString = JSON.stringify(data);

          if (user) {
            const id = attributes?.id;
            const resAttributes = await API.graphql({
              query: updateCandidate,
              variables: {
                BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
                candidateId: id,
                data: dataString,
              },
            });
            return resAttributes;
          }
        } catch (err) {
          console.log("updateCategoryStatusAttributes... error...", err);
          return Promise.reject(err);
        }
      },
      [JSON.stringify(attributes)]
    );

    const updateOnboardingStatus = useCallback(async (guid) => {
      try {
        const user = await Auth.currentAuthenticatedUser();
        if (!user) return;
        const subId = user.attributes.sub;
        let resUpdate = await API.graphql({
          query: updateCandOnboardingStatus,
          variables: {
            guid: guid,
            subID: subId,
          },
        });
        console.log("updateOnboardingStatus...", resUpdate);
      } catch (error) {
        console.log("updateOnboardingStatus... error...", error);
        return Promise.reject(error);
      }
    }, []);

    const getOnboardingStatus = useCallback(async () => {
      try {
        const user = await Auth.currentAuthenticatedUser();
        if (!user) return;
        const guid = await getGuid();
        let resOnboarding = await API.graphql({
          query: getCandOnboardingStatus,
          variables: {
            guid: guid,
          },
        });
        const status =
          resOnboarding?.data?.getCandOnboardingStatus?.onboardingComplete ??
          false;
        return status;
      } catch (error) {
        console.log("getOnboardingStatus... error...", error);
        return true;
      }
    }, []);

    const checkStatus = () => {
      const onBoardingStatus = localStorage.getItem("onboarding");
      if (onBoardingStatus == "false" || onBoardingStatus == "null") {
        router.push({
          pathname: "/select-category",
          query: {
            ref: router.query.ref || undefined, // Ensure ref is only included if it exists
          },
        });
      }
    };

    const clearCandidateData = () => {
      localStorage.removeItem("guid");
      localStorage.removeItem("onboarding");
      localStorage.removeItem("dormant");
    };
    useEffect(() => {
      checkUser();
    }, []);

    const contextValue = {
      checkUser,
      checkStatus,
      updateAttributes,
      updateCategoryStatusAttributes,
      insertAttributes,
      getOnboardingStatus,
      clearCandidateData,
      attributes,
      guid,
      signedIn,
      isProcessing,
      isCandidateExistsPhnxDB,
      getCandidateLoginData,
      getId,
    };

    return (
      <UserContext.Provider value={contextValue}>
        <WrappedComponent {...props} />
      </UserContext.Provider>
    );
  };
};

export default withAuth;
