import classNames from "classnames";
import React from "react";
import { useTranslation } from "react-i18next";
import Skeleton from "react-loading-skeleton";
import "react-multi-carousel/lib/styles.css";
import useListJobOrder from "~/hook/useListJobOrder";
import JobCard from "./Card";
import styles from "./FeaturedJobs.module.scss";
import {
  baseFilters,
  midCareerFilters,
  midCareerHighFilters,
} from "./mockDataNowFeature";
import { mockDataNowFeature } from "./mockDataNowFeature";

const FeaturedJobs = (props) => {
  const { typeId, myRef } = props;
  const { t } = useTranslation();

  const loading = false;

  const jobs = mockDataNowFeature;

  return (
    <>
      <section
        id="latest_jobs"
        className={classNames("d-flex flex-column", styles.nowFeatureBg)}
        ref={myRef}
      >
        <div className={styles.sectionBackground}>
          <div className={styles.one}>
            <h2>Latest Job Openings</h2>
          </div>
          {loading ? (
            <div>
              {" "}
              <Skeleton height={323} width="100%" />
            </div>
          ) : (
            <>
              {/* ----------------row part started--------------------------- */}
              <div className={`row`}>
                {/* ------------------------- column part-------------------- */}
                {jobs.map((data, index) => (
                  <React.Fragment key={index}>
                    <JobCard data={data} index={index} typeId={typeId} />
                  </React.Fragment>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default FeaturedJobs;
