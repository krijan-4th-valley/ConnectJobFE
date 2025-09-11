import classnames from "classnames";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Spinner from "react-bootstrap/Spinner";
import ApplyConfirm from "~/components/ApplyConfirm/index";
import ApplyForm from "~/components/ApplyForm/index";
import { useFilePickerStore } from "~/store";
import useJobOrder from "~/hook/useJobOrder";
import useListOptionsMasterDb from "~/hook/useListOptionsMasterDb";
import withAuth from "~/utils/withAuth";
import withLayout from "~/utils/withLayout";
import styles from "./styles.module.scss";

const initFiles = [
  {
    id: "english",
    label: "CV (English)",
    file: undefined,
  },
  {
    id: "japanese",
    label: "CV (Japanese)",
    file: undefined,
  },
];

function JobForm() {
  // const { bhRestToken, listSelectOptions } = props;
  const [cvFiles, setCVFiles] = useState(initFiles);
  const [status, setStatus] = useState(1);
  const [formData, setFormData] = useState({});
  const router = useRouter();
  const { id } = router.query;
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

  const { loading, job } = useJobOrder({ id, fields });

  const listFieldOptionsMasterDb = [
    "PHONE_COUNTRY_CODE",
    "COUNTRY",
    "MAIN_BUSINESS_TYPE",
    "SCHOOL_COUNTRY",
    "SCHOOL",
    "SCHOOL_MAJOR",
    "DEGREE",
    "LANGUAGE_LEVEL",
    "PHNX_JP_EXAM_LIST",
    "JLPT_LEVEL",
    "POSITION",
    "EMPLOYMENT_TYPE",
    "PHNX_SKILL_TECH",
  ].toString();

  const { loadingState, listSelectOptionsMasterDb } = useListOptionsMasterDb(
    listFieldOptionsMasterDb
  );
  // Initialize Zustand store with values
  const { setCVFiles, setStatus, setFormData } = useFilePickerStore();

  // Set initial values in the store if needed
  React.useEffect(() => {
    setFormData({ listOptionsMasterDb: listSelectOptionsMasterDb ?? [], job });
  }, [listSelectOptionsMasterDb, job, setFormData]);

  if (loading && loadingState)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "100px",
        }}
      >
        <Spinner animation="border" variant="primary" />
      </div>
    );

  const isTalkSessionEvent = job?.customText6 === "TALK_SESSION_EVENT";
  const isMidCareer = job?.customText23 === "[Mid Career]";
  const isCasualEventNJob =
    job?.customText6 === "CASUAL_EVENT" || job?.customText6 === "Casual Job";

  const ApplyContent = () =>
    status === 1 ? (
      <>
        <div className="row">
          {/* <div className={classnames(styles.title, "col-3")}>{"Apply"}</div> */}
          <div className={classnames(styles.message, "col-12")}>
            {"Fill in the required fields to complete application"}
          </div>
        </div>
        {/* <div className="d-block d-md-none">
          <Breadcrumbs items={breakcumbs} />
        </div> */}
        <div className={classnames(styles.title, "d-none d-block-md")}>
          {"Apply"}
        </div>
        <ApplyForm
          isTalkSessionEvent={isTalkSessionEvent}
          isMidCareer={isMidCareer}
          isCasualEventNJob={isCasualEventNJob}
        />
      </>
    ) : (
      <>
        <div className="row">
          {/* <div className={classnames(styles.title, "col-4")}>
            {"Confirm Information"}
          </div> */}
          <div className={classnames(styles.message, "col-12")}>
            {"Please confirm your information and complete application"}
          </div>
        </div>
        {/* <div className="d-block d-md-none">
          <Breadcrumbs items={breakcumbs} />
        </div> */}
        <div className={classnames(styles.title, "d-none d-block-md")}>
          {"Confirm Information"}
        </div>
        <ApplyConfirm
          isTalkSessionEvent={isTalkSessionEvent}
          isCasualEventNJob={isCasualEventNJob}
          isMidCareer={isMidCareer}
        />
      </>
    );

  const breakcumbs = [
    { name: "Home", path: "/" },
    { name: "Joblist", path: "/search-job/job-list" },
  ];
  if (job) {
    breakcumbs.push({
      name: job.title,
      path: "#",
    });
  }
  return (
    <div className={classnames("container-padding")}>
      {/* <JobSummary job={job} /> */}
      <ApplyContent />
    </div>
  );
}
export default withAuth(withLayout(JobForm), true, true);
