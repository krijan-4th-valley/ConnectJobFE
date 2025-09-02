import React, { useEffect, useState } from "react";
import classnames from "classnames";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./JobFormComplete.module.scss";
import withLayout from "~/utils/withLayout";
import JobSummary from "~/components/Job/JobSummary";
import withAuth from "~/utils/withAuth";
import useJobOrder from "~/hook/useJobOrder";
import DateMemoSmall from "./DateMemoSmall";

function JobFormComplete() {
  const router = useRouter();
  const { id } = router.query;
  const [url, setUrl] = useState();

  const fields = [
    "benefits",
    "customText1",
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

  const listFieldOptions = [
    "customText9",
    "customText40",
    "customTextBlock9",
    "occupation",
  ].toString();

  const { loading, job } = useJobOrder({ id, fields });

  useEffect(() => {
    for (let key in job) {
      if (key === "customText6") {
        if (job[key] === "FAIR_EVENT") {
          setUrl(`${process.env.NEXT_PUBLIC_URL}/fair-event/${id}`);
        } else {
          setUrl(`${process.env.NEXT_PUBLIC_URL}/job-detail/${id}`);
        }
      }
    }
    return () => {
      window.history.forward();
    };
  }, [id, job]);

  return loading ? (
    <></>
  ) : (
    <div className={classnames("container-padding")}>
      <div className={styles.title}>{"Thank you very much!"}</div>
      <div className={styles.status}>
        <div className={styles.statusText}>{`Completed`}</div>
      </div>
      <div
        className={styles.contentTitle}
      >{`Application details  応募内容`}</div>
      <a style={{ color: "#EB4F1E" }} href={url}>
        {job && <JobSummary job={job} complete={true} />}
      </a>
      {job && <DateMemoSmall job={job} />}
      <div className={classnames("row row-md-reverse", styles.btnGroup)}>
        <div className="col-12 col-md-6">
          <Link href="/profile">
            <button
              className={classnames("btn btn-primary w-100", styles.btnWrapper)}
            >
              <span className={styles.btnText}>{`Edit Profile`}</span>
            </button>
          </Link>
        </div>

        <div className="col-12 col-md-6">
          <Link href="/">
            <button
              className={classnames(
                "btn w-100",
                styles.btnWrapper,
                styles.btnInfo
              )}
            >
              <span
                className={styles.btnText}
              >{`Explore other opportunities`}</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default withAuth(withLayout(JobFormComplete), true);
