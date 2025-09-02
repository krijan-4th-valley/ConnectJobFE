import classNames from "classnames";
import { useTranslation } from "react-i18next";
import JobEvent from "~/components/Job/JobEvent";
import styles from "./MidCareerJobEvent.module.scss";

const MidCareerJobEvent = () => {
  const { t } = useTranslation();

  const midCareerData = [
    {
      id: "1",
      name: t("mid_career"),
      text1: t("explore_now"),
      paragraphText: t("mid_careers.mid_career1.paragraphText"),
      jobEventLink: "/job-event/mid-career",
    },
    {
      id: "2",
      name: t("mid_career_highclass"),
      text1: t("explore_now"),
      paragraphText: t("mid_careers.mid_career2.paragraphText"),
      jobEventLink: "/job-event/mid-career-high-class",
    },
  ];

  // const myMidCareerString = t("find_more_jobs_midcareer");
  // const splitMidCareerString = myMidCareerString.split("\n");
  // const firstString = Array.isArray(splitMidCareerString)
  //   ? splitMidCareerString[0]
  //   : "";
  // const secondString = Array.isArray(splitMidCareerString)
  //   ? splitMidCareerString[1]
  //   : "";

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
        <h5 style={{fontWeight:"550"}}> For Mid-Careers</h5>
        <div className={classNames("d-flex w-100", styles.content)}>
          <JobEvent
            index={4}
            type={"mid_carrer"}
            textOver={t("business_pos")}
            jobEventData={midCareerData}
            midCareer={true}
            route={`/search-job/mid-career-business`}
          />
        </div>
      </div>
    </section>
  );
};

export default MidCareerJobEvent;
