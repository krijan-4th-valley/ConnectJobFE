import classNames from "classnames";
import { useTranslation } from "react-i18next";
import JobEvent from "~/components/Job/JobEvent";
import styles from "../MidCareerJobEvent/MidCareerJobEvent.module.scss";

const OtherJobEvent = () => {
  const { t } = useTranslation();

  const midCareerData = [
    {
      id: "1",
      name: t("other_jobs.connect_job_nepal.title"),
      text1: t("explore_now"),
      paragraphText: t("other_jobs.connect_job_nepal.paragraphText"),
      jobEventLink: "https://nepal.connectiu.com/",
    },
    {
      id: "2",
      name: t("other_jobs.connect_job_south_asia.title"),
      text1: t("explore_now"),
      paragraphText: t("other_jobs.connect_job_south_asia.paragraphText"),
      jobEventLink: "https://www.southasia.connectiu.com/",
    },
  ];

  return (
    <section id="midCareerJobEvent" className={`w-100 ${styles.jobEvent}`}>
      <div className={styles.sectionBackground}>
        <div
          className={classNames(
            "d-flex flex-column flex-md-row  justify-content-between",
            styles.title
          )}
        ></div>
        {/* <h2 style={{ textAlign: "center" }}>{firstString}</h2>
        <div className={styles.one}>
          <h2>{secondString}</h2>
        </div> */}
        <h5 style={{ fontWeight: "550" }}>Others</h5>
        <div className={classNames("d-flex w-100", styles.content)}>
          <JobEvent
            index={4}
            type={"other"}
            textOver={t("business_pos")}
            jobEventData={midCareerData}
            midCareer={true}
            // route={`/search-job/mid-career-business`}
          />
        </div>
      </div>
    </section>
  );
};

export default OtherJobEvent;
