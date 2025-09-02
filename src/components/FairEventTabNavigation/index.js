import React from "react";
import classNames from "classnames";
import styles from "./FairEventTabNavigation.module.scss";

const FairEventTabNavigation = ({ activeTab, setActiveTab }) => {
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };
  return (
    <div className={classNames(styles.gridConatiner)}>
      {/* --------------------1st tab------------------- */}
      <div
        onClick={() => handleTabChange("eventDescription")}
        className={classNames(
          `${
            activeTab === "eventDescription" ? styles.active : styles.unactive
          }`,
          styles.gridItem
        )}
      >
        Event Description
      </div>
      {/* --------------------2nd tab------------------- */}
      <div
        onClick={() => handleTabChange("eventInformation")}
        className={classNames(
          `${
            activeTab === "eventInformation" ? styles.active : styles.unactive
          }`,
          styles.gridItem
        )}
      >
        Process / Requirements
      </div>
      {/* ---------------------------3rd tab---------------------------- */}
      <div
        onClick={() => handleTabChange("company")}
        className={classNames(
          `${activeTab === "company" ? styles.active : styles.unactive}`,
          styles.gridItem
        )}
      >
        Company List
      </div>
    </div>
  );
};

export default FairEventTabNavigation;
