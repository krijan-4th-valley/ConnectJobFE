import React, { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./CompanyFairJob.module.scss";
import classNames from "classnames";
import Link from "next/link";
import { Collapse } from "react-bootstrap";
import JobTag from "../JobTag";
import useListEntityFile from "~/hook/useListEntityFile";
import useListJobOrder from "~/hook/useListJobOrder";

const CompanyFairJob = (props) => {
  const dispatch = useDispatch();
  const { jobs } = props;
  const [open, setOpen] = useState(false);

  const { loadingImages, files } = useListEntityFile({
    entityId: jobs[0].id,
    entityType: "JobOrder",
    fileType: "[image]company logo",
  });

  const renderCompanyJob = (job) => (
    <div
      key={`job_${job.id}`}
      className={classNames("d-flex flex-column w-100 mt-4", styles.jobBox)}
    >
      <div className="d-flex flex-row">
        <JobTag tags={job.category} />
      </div>
      <div className="row mt-md-3">
        <div className={classNames(styles.jobTitle, "col-12 col-md-9")}>
          {job.title}
        </div>
        <Link href={`/job-detail/${job.id}`}>
        <div className="col-12 col-md-3">
          
            <button
              className={classNames(styles.seeDetail, "btn-block-md-down")}
            >
              <span>See Detail</span>
            </button>
          
        </div>
        </Link>
      </div>
    </div>
  );

  return (
    <div className={classNames("row my-4 my-md-5", styles.companyFairJob)}>
      <div className={classNames("col-12 col-md-4")}>
        <div
          className={classNames(
            styles.logoBox,
            "d-flex flex-column align-items-center justify-content-center"
          )}
        >
          <img
            alt={jobs[0]?.title}
            src={files?.company_logo}
            className={classNames(styles.logo)}
          />
        </div>
      </div>
      <div className={classNames("col-12 col-md-8", styles.companyDetail)}>
        <div>
          <span className={styles.title}>Company</span>
          <span className={styles.companyName}>{jobs[0]?.customText10}</span>
        </div>
        <div className={classNames("mt-3")}>
          <button
            className={classNames(
              "d-flex flex-row align-items-center",
              "btn-block-md-down",
              styles.actionButton
            )}
            onClick={() => setOpen(!open)}
          >
            <span>{open ? "Close Job List" : "Open Job List"}</span>
            <img
              src={
                open
                  ? `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/ic-arrow-up.svg`
                  : `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/ic-arrow-down.svg`
              }
              className={styles.iconArrow}
            />
          </button>
          <Collapse in={open}>
            <div>{jobs.map((job) => renderCompanyJob(job))}</div>
          </Collapse>
        </div>
      </div>
    </div>
  );
};

export default CompanyFairJob;
