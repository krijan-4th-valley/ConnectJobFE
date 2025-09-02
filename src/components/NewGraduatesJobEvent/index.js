import classNames from "classnames";
import { useTranslation } from "react-i18next";
import JobEvent from "../Job/JobEvent";
import styles from "./NewGraduatesJobEvent.module.scss";

const NewGraduatesJobEvent = (props) => {
  const { t } = useTranslation();
  const fresherData = [
    {
      id: "1",
      name: t("foreign_abroad"),
      text1: t("explore_now"),
      paragraphText: t("fresher.fresher1.paragraphText"),
      jobEventLink: "/job-event/students_worldwide",
    },
    {
      id: "2",
      name: t("foreign_japan"),
      text1: t("explore_now"),
      paragraphText: t("fresher.fresher2.paragraphText"),
      jobEventLink: "/job-event/international_student_studying_in_japan",
    },
    {
      id: "3",
      name: "日本人・海外大生はこちら",
      text1: t("explore_now"),
      paragraphText: t("fresher.fresher3.paragraphText"),
      jobEventLink: "/job-event/japanese_speakers",
    },
  ];
  // const myFresherString = Services;
  // // t("our_services");
  // //  t("find_more_jobs_fresher");
  // const splitFresherString = myFresherString.split("\n");
  return (
    <section
      id="services"
      className={classNames(styles.jobEvent, "w-100")}
    >
      <div className={styles.sectionBackground}>
        <div
          className={classNames(
            "d-flex flex-column flex-md-row justify-content-between",
            styles.title
          )}
        ></div>
        {/* <h2 style={{ textAlign: "center" }}>
          {Array.isArray(splitFresherString) && splitFresherString[0]}
        </h2> */}
        <div className={styles.one}>
          <h2> Services</h2>
        </div>
        <h5 style={{ fontWeight:550 }}> For Junior / Freshers </h5>
        <div className={classNames("d-flex w-100", styles.content)}>
          <JobEvent
            index={1}
            type={"new_graduates"}
            textOver={t("native_ja_speaker")}
            jobEventData={fresherData}
            textBadge={t("job_hunt_overseas")}
            route=""
          />
        </div>
      </div>
    </section>
  );
};

export default NewGraduatesJobEvent;
