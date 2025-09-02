import React from "react";
import styles from "./JobSalaryInterviewLocation.module.scss";
import classNames from "classnames";

const JobSalaryInterviewLocation = ({ salary, isOnline, location, cs }) => {
  let salaryUnit = "Yen";
  const renderSalary = (cs = "mt-2") => (
    <div className={classNames("d-flex align-items-center", styles.salary, cs)}>
      <img
        src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/search/salary.svg`}
        alt={`salary`}
      />
      {`${salary} ${salaryUnit}`}
    </div>
  );
  const renderInterview = (cs = "mt-2") => (
    <div
      className={classNames("d-flex align-items-center", styles.content, cs)}
    >
      <img
        src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/search/global.svg`}
        alt={`global`}
      />
      {isOnline ?? ""}
    </div>
  );
  const renderLocation = (cs = "mt-2") => (
    <div
      className={classNames("d-flex align-items-center", styles.content, cs)}
    >
      <img
        src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/search/location.svg`}
        alt={`location`}
      />
      {location}
    </div>
  );
  return (
    <>
      <div className={classNames("d-none d-md-block", cs)}>
        <div className={classNames("d-flex flex-row mt-3")}>
          {renderSalary()}
          {/* {renderInterview()} */}
          {renderLocation()}
        </div>
      </div>
      <div
        className={classNames(
          "row m-0 d-block d-md-none",
          cs,
          styles.silSection
        )}
      >
        <div className={classNames("d-flex flex-row")}>
          {renderSalary()}
          {renderLocation()}
          {/* {renderInterview()} */}
          {/* </div>
        // {renderInterview("mt-2 ml-0")} */}
        </div>
      </div>
    </>
  );
};

export default JobSalaryInterviewLocation;
