import { JOB_ORDERS } from "./mockup/job_orders";
import company from "./mockup/company.json";

export const listJobFairs = async (type = null) => {
  return JOB_ORDERS.filter((feature) => {
    if (type === null) {
      // customText19 !== null => Now Feature
      return (
        feature.customText6 === "FAIR_EVENT" && feature.customText19 !== null
      );
    } else {
      // Get job fair by type
      return (
        feature.customText6 === "FAIR_EVENT" && feature.customText24 === type
      );
    }
  });
};

export const loadListJobs = async (type) => {
  JOB_ORDERS.map((item) => {
    item.clientCorporation.pictureURL = company.pictureURL;
    item.clientCorporation.companyURL = company.companyURL;
    item.clientCorporation.name = company.name;
    // item.clientCorporation.companyDescription = company.companyDescription;
  });
  return JOB_ORDERS;
};
