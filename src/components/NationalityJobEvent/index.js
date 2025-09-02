import styles from "./NationalityJobEvent.module.scss";
// import JobEventBigSize from "~/components/JobEventBigSize";
import { useTranslation } from "react-i18next";
import JobEventBigSize from "~/components/Job/JobEventBigSize";
// import { data } from "../JobEvent/constData";

const NationalityJobEvent = (props) => {
  const { t } = useTranslation();

  const mockJobData = {
    leadingText: "All about",
    slides: [
      {
        id: "Myanmar",
        content: {
          title: "Job Vacancies in Myanmar  " + " (မြန်မာမှ အလုပ်အကိုင်များ)",
          data: t("job_pos_myanmar_people_in_myanmar"),
        },
      },
    ],
  };

  return (
    <section
      id="nationalityJobEvent"
      className={`w-100 ${styles.sectionBackground}`}
    >
      <div className={styles.one}>
        {/* <h2>{t("job_event_in_myanmar")}</h2> */}
        <h2> {t("work_overseas")} </h2>
      </div>
      <JobEventBigSize
        imageUrl={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/feature/myanmar.png`}
        textOver={t("myanmar")}
        textUnder={t("job_pos_myanmar_people_in_myanmar")}
        link="/search-job/myanmar"
        data={mockJobData.slides}
      />
    </section>
  );
};

export default NationalityJobEvent;



