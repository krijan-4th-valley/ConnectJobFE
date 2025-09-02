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

const FeaturedJobs = (props) => {
  const { typeId, myRef } = props;
  const { t } = useTranslation();

  const filterByCategory =
    typeId === 3
      ? midCareerFilters
      : typeId === 4
      ? midCareerHighFilters
      : baseFilters;

  const count = typeId === 3 || typeId === 4 ? 4 : 10;

  const start = 0;
  const fields = [
    "benefits",
    "customText1",
    "customText5",
    "customText6",
    "customText7",
    "customText8",
    "customText9",
    "customText10",
    "customText12",
    "customText13",
    "customText18",
    "customText19",
    "customText20",
    "customText21",
    "customText22",
    "customText23",
    "customText24",
    "customText25",
    "customText40",
    "customTextBlock1",
    "customTextBlock2",
    "customTextBlock3",
    "customTextBlock4",
    "customTextBlock5",
    "dateEnd",
    "description",
    "employmentType",
    "id",
    "isOpen",
    "skills",
    "startDate",
    "title",
    "travelRequirements",
    "salary",
  ].toString();

  const { loading, jobs } = useListJobOrder(
    undefined,
    filterByCategory,
    [],
    count,
    start,
    fields
  );

  return (
    <>
      <section
        id="latest_jobs"
        className={classNames("d-flex flex-column", styles.nowFeatureBg)}
        ref={myRef}
      >
        <div className={styles.sectionBackground}>
          <div className={styles.one}>
            <h2>
              {/* {typeId ? "Featured Jobs" : t("mid_career")} */}
              Latest Job Openings
            </h2>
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
                {jobs
                  .sort((a, b) => {
                    return a.customText25 - b.customText25;
                  })
                  .map((data, index) => (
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
