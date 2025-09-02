import classNames from "classnames";
import styles from "./JobTabNavigation.module.scss";

const JobTabNavigation = ({ activeTab, setActiveTab, isEvent }) => {
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <>
      <div className={classNames(styles.gridConatiner)}>
        {/* --------------------1st tab------------------- */}
        <div
          onClick={() => handleTabChange("jobDescription")}
          className={classNames(
            `${
              activeTab === "jobDescription" ? styles.active : styles.unactive
            }`,
            styles.gridItem
          )}
        >
          {isEvent ? "Event Description" : "Job Description"}
        </div>
        {/* --------------------2nd tab------------------- */}
        <div
          onClick={() => handleTabChange("jobInformation")}
          className={classNames(
            `${
              activeTab === "jobInformation" ? styles.active : styles.unactive
            }`,
            styles.gridItem
          )}
        >
          {isEvent
            ? "Process / Requirements"
            : "Requirement / Benefit / Process"}
        </div>
        {/* --------------------------3rd tab------------------------ */}
        <div
          onClick={() => handleTabChange("company")}
          className={classNames(
            `${activeTab === "company" ? styles.active : styles.unactive}`,
            styles.gridItem
          )}
        >
          Company Information
        </div>
      </div>
    </>
  );
};

export default JobTabNavigation;
