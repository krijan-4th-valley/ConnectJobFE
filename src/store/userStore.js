import { create } from "zustand";
import { API, Auth } from "aws-amplify";
import { useRouter } from "next/navigation";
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
import transferCandidate from "../utils/transferCandidate";
import transferCandidatePhnxDb from "../utils/transferCandidatePhnxDb";
import transferFieldForm from "../utils/transferFieldForm";

export const useUserStore = create((set, get) => ({
  // State
  guid: "",
  attributes: {},
  signedIn: false,
  isProcessing: null,

  // Actions
  setGuid: (guid) => set({ guid }),
  setAttributes: (attributes) => set({ attributes }),
  setSignedIn: (signedIn) => set({ signedIn }),
  setIsProcessing: (isProcessing) => set({ isProcessing }),

  checkUser: async (requiredLogin = false, userAttributes = false) => {
    try {
      set({ isProcessing: true });
      const user = await Auth.currentAuthenticatedUser();

      if (user) {
        set({ signedIn: true, isProcessing: false });
        get().getGuid();
        if (userAttributes) {
          get().getAttributes();
        }
      } else if (requiredLogin) {
        // Handle redirect logic here if needed
        localStorage.removeItem("guid");
        localStorage.removeItem("onboarding");
        localStorage.removeItem("dormant");
      }
    } catch (err) {
      if (requiredLogin) {
        localStorage.removeItem("guid");
        localStorage.removeItem("onboarding");
        localStorage.removeItem("dormant");
      }
      set({ isProcessing: false });
    }
  },

  getGuid: async () => {
    try {
      const user = await Auth.currentAuthenticatedUser();
      if (!user) return;

      const subId = user.attributes.sub;
      let resCandidate = await API.graphql({
        query: getCandidateBySub,
        variables: { subID: subId },
      });

      const candidate = resCandidate?.data?.getCandidateBySub;
      if (candidate) {
        const guid = candidate.guid;
        set({ guid });
        localStorage.setItem("guid", guid);
        return guid;
      } else {
        const resCreate = await API.graphql({
          query: createCandidatePhnxDb,
          variables: { subID: subId },
        });
        const newGuid = resCreate?.data?.createCandidatePhnxDb?.guid;
        if (newGuid) {
          set({ guid: newGuid });
          localStorage.setItem("guid", newGuid);
          return newGuid;
        }
      }
    } catch (error) {
      console.log("getGuid... error...", error);
      return null;
    }
  },

  getAttributes: async () => {
    try {
      const guid = get().guid;
      if (!guid) return;

      let resAttributes = await API.graphql({
        query: getCandLoginData,
        variables: { guid },
      });

      const attributes =
        resAttributes?.data?.getCandLoginData?.attributes || {};
      set({ attributes });
      return attributes;
    } catch (error) {
      console.log("getAttributes... error...", error);
      return {};
    }
  },

  updateAttributes: async (newAttributes) => {
    try {
      const guid = get().guid;
      if (!guid) return;

      const user = await Auth.currentAuthenticatedUser();
      if (!user) return;

      const subId = user.attributes.sub;
      let resUpdate = await API.graphql({
        query: updateCandidate,
        variables: {
          guid,
          subID: subId,
          attributes: newAttributes,
        },
      });

      if (resUpdate?.data?.updateCandidate) {
        const updatedAttributes = { ...get().attributes, ...newAttributes };
        set({ attributes: updatedAttributes });
        return updatedAttributes;
      }
    } catch (error) {
      console.log("updateAttributes... error...", error);
      return Promise.reject(error);
    }
  },

  updateCategoryStatusAttributes: async (category, status) => {
    try {
      const guid = get().guid;
      if (!guid) return;

      const user = await Auth.currentAuthenticatedUser();
      if (!user) return;

      const subId = user.attributes.sub;
      const currentAttributes = get().attributes;
      const categoryKey = `${category}Status`;

      if (currentAttributes[categoryKey] !== status) {
        const newAttributes = { ...currentAttributes, [categoryKey]: status };
        let resUpdate = await API.graphql({
          query: updateCandidate,
          variables: {
            guid,
            subID: subId,
            attributes: newAttributes,
          },
        });

        if (resUpdate?.data?.updateCandidate) {
          set({ attributes: newAttributes });
          return newAttributes;
        }
      } else {
        return currentAttributes;
      }
    } catch (err) {
      console.log("updateCategoryStatusAttributes... error...", err);
      return Promise.reject(err);
    }
  },

  insertAttributes: async (newAttributes) => {
    try {
      const guid = get().guid;
      if (!guid) return;

      const user = await Auth.currentAuthenticatedUser();
      if (!user) return;

      const subId = user.attributes.sub;
      const currentAttributes = get().attributes;
      const updatedAttributes = { ...currentAttributes, ...newAttributes };

      let resUpdate = await API.graphql({
        query: updateCandidate,
        variables: {
          guid,
          subID: subId,
          attributes: updatedAttributes,
        },
      });

      if (resUpdate?.data?.updateCandidate) {
        set({ attributes: updatedAttributes });
        return updatedAttributes;
      }
    } catch (error) {
      console.log("insertAttributes... error...", error);
      return Promise.reject(error);
    }
  },

  updateOnboardingStatus: async (guid) => {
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
  },

  getOnboardingStatus: async () => {
    try {
      const user = await Auth.currentAuthenticatedUser();
      if (!user) return;

      const guid = await get().getGuid();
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
  },

  checkStatus: () => {
    const onBoardingStatus = localStorage.getItem("onboarding");
    if (onBoardingStatus == "false" || onBoardingStatus == "null") {
      // Handle redirect logic here if needed
      return false;
    }
    return true;
  },

  clearCandidateData: () => {
    localStorage.removeItem("guid");
    localStorage.removeItem("onboarding");
    localStorage.removeItem("dormant");
    set({ guid: "", attributes: {}, signedIn: false });
  },

  isCandidateExistsPhnxDB: async (subId) => {
    try {
      let resCandidate = await API.graphql({
        query: isCandidateExists,
        variables: { subID: subId },
      });
      return resCandidate?.data?.isCandidateExists || false;
    } catch (error) {
      console.log("isCandidateExistsPhnxDB... error...", error);
      return false;
    }
  },

  getCandidateLoginData: async (guid) => {
    try {
      let resCandidate = await API.graphql({
        query: getCandLoginData,
        variables: { guid },
      });
      return resCandidate?.data?.getCandLoginData || null;
    } catch (error) {
      console.log("getCandidateLoginData... error...", error);
      return null;
    }
  },

  getId: () => {
    return get().guid;
  },
}));

