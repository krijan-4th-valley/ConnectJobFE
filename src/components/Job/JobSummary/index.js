import classNames from "classnames";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import Skeleton from "react-loading-skeleton";
import "react-multi-carousel/lib/styles.css";
import { toast } from "react-toastify";
import SpinnerApply from "~/components/LoadingPage/SpinnerApply";
import UserContext from "~/context/UserContext";
import useListJobSubmission from "~/hook/useListJobSubmission";
import { removeBigBrackets } from "~/utils/util";
import JobSalaryInterviewLocation from "../../JobSalaryInterviewLocation";
import styles from "./JobSummary.module.scss";

const JobSummary = (props) => {
  const [tags, setTags] = useState([]);
  const { t } = useTranslation();
  const [disabled, setDisabled] = useState(false);
  const { attributes } = useContext(UserContext);
  const {
    job,
    complete,
    isEvent,
    handleModalShow,
    datememos,
    hasNoChild,
    isEmploymentType,
    isTalkSessionEvent,
    onBoardingStatus,
  } = props;

  // Check whether event is apply or not
  // Even if one event is true, it will display apply to true
  const isEventFilterApply =
    Array.isArray(datememos) && datememos.some((data) => data.isApply === true);

  // apply link
  let link = `/job-form/${job.id}`;

  const { loading, listJobSubmission } = useListJobSubmission(
    `jobOrder='${job.id}' AND candidate=${attributes.id}`,
    "candidate",
    100,
    true
  );

  // If loading is false & no jobs is applied then toast pop up
  useEffect(() => {
    if (
      loading === false &&
      listJobSubmission.length == 0 &&
      isEvent &&
      !hasNoChild
    ) {
      toast("One more step, Let's Apply!", {
        position: toast.POSITION.TOP_CENTER,
        className: styles.toast,
        hideProgressBar: true,
        autoClose: false,
        onClick: () => {
          handleModalShow();
        },
        style: { marginTop: "40px" },
      });
    } else if (loading === false && listJobSubmission.length > 0) {
      setDisabled(true);
    }
  }, [listJobSubmission]);

  //Display tags i.e. Online, Japanese e.t.c
  useEffect(() => {
    const listTag = [];
    if (job.customText21 != null ?? job.customText21) {
      listTag.push(job.customText21);
    }
    if (job.customText22 != null ?? job.customText22) {
      listTag.push(job.customText22);
    }
    setTags(listTag);
  }, [job]);

  // Function to get the label based on the tag
  const getLabel = (tag) => {
    switch (removeBigBrackets(tag)) {
      case "Online":
        return "Online Interview";
      case "Offline, Online":
        return "Offline, Online Interview";
      case "Online, Offline":
        return "Offline, Online Interview";
      case "Offline":
        return "Offline Interview";
      case "Japanese":
        return "Japanese Required";
      case "English":
        return "English Required";
      case "Japanese, English":
        return "Japanese, English Required";
      case "English, Japanese":
        return "Japanese, English Required";
      default:
        return "";
    }
  };

  return (
    <>
      {isTalkSessionEvent ? (
        <>
          <div className={styles.topContainer}>
            <div className={styles.topContainerContent}>
              {" "}
              <h1>
                <img
                  src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/insurance/logo_white.png`}
                  alt=""
                />{" "}
                Insurance
              </h1>{" "}
              <p> {t("insurance.detailContent.title")} </p>
              <div>
                <span>{t("insurance.detailContent.injury")}</span>
                <span>{t("insurance.detailContent.illness")}</span>
                <span>{t("insurance.detailContent.income_security")}</span>
                <span
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "#fff",
                    padding: "0px",
                    margin: "0px",
                    fontSize: "14px",
                    position: "relative",
                    bottom: "-10px",
                  }}
                >
                  {t("insurance.detailContent.etc")}
                </span>
              </div>
            </div>
          </div>
        </>
      ) : (
        ""
      )}
      <div className={classNames("row", styles.jobSummary)}>
        <div
          className={classNames("col-2 col-xs-2 col-sm-2", styles.logoSection)}
        >
          {job.files?.company_logo ? (
            <img
              alt=""
              src={job.files?.company_logo ?? ""}
              className={styles.logo}
            />
          ) : isTalkSessionEvent ? (
            <img
              alt="company logo"
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/insurance/insurance.png`}
              className={styles.insuranceLogo}
            />
          ) : (
            <div className={styles.skeletonImage}>
              <Skeleton height={80} width={60} />
            </div>
          )}
        </div>
        <div className={classNames(styles.info, "col-10 col-xs-10 col-sm-8")}>
          {isTalkSessionEvent ? (
            <div className={styles.insuranceName}>{job.title}</div>
          ) : (
            <div className={styles.jobName}>{job.title}</div>
          )}
          <div className={classNames("d-flex flex-row align-items-end")}>
            {isTalkSessionEvent ? (
              <div className={styles.insuranceCompanyName}>
                {job.customText10}
              </div>
            ) : (
              <div className={styles.companyName}>{job.customText10}</div>
            )}
          </div>
          {!isTalkSessionEvent && (
            <JobSalaryInterviewLocation
              salary={job.customTextBlock3 ? job.customTextBlock3 : 0}
              isOnline={job.customText21}
              location={job.customText19}
              cs="mt-3"
            />
          )}
          {isTalkSessionEvent ? (
            <div className={classNames("mt-md-2")} style={{ width: "80vw" }}>
              <div className={styles.badge}>
                <span>Languauge: &nbsp; Japanese & English Available </span>
              </div>
            </div>
          ) : (
            tags.length > 0 && (
              <div className={classNames("mt-md-2", styles.tagContainer)}>
                {tags.map((tag, index) => (
                  <div
                    className={styles.badge}
                    key={`job_${job.id}_tag_${index}`}
                  >
                    <span>{getLabel(tag)}</span>
                  </div>
                ))}
                <div className={styles.badge}>
                  <span>{removeBigBrackets(job.customText20)}</span>
                </div>
              </div>
            )
          )}
        </div>
        <div className={classNames(styles.info, "col-12 col-xs-12 col-sm-2")}>
          {!complete ? (
            <div className={classNames("mt-4", styles.buttonWrapper)}>
              {loading ? (
                <Skeleton height={20} width={100} />
              ) : isEmploymentType & !hasNoChild ||
                onBoardingStatus === false ? (
                <Button
                  disabled={disabled || onBoardingStatus === null}
                  className={classNames("btn btn-primary")}
                  onClick={handleModalShow}
                  style={{ padding: "10px 30px", borderRadius: "20px" }}
                >
                  <span>
                    {onBoardingStatus === null ? (
                      <SpinnerApply />
                    ) : isEventFilterApply ? (
                      "Applied1"
                    ) : (
                      "Apply"
                    )}
                  </span>
                  {/* <span
                className={classNames(styles.arrow, styles.arrowLine)}
              ></span> */}
                </Button>
              ) : (
                <Link href={link}>
                  <Button
                    disabled={disabled || onBoardingStatus === null}
                    className={classNames("btn btn-primary")}
                    style={{ padding: "10px 30px", borderRadius: "20px" }}
                  >
                    <span>
                      {onBoardingStatus === null ? (
                        <SpinnerApply />
                      ) : disabled ? (
                        "Applied"
                      ) : (
                        "Apply"
                      )}
                    </span>
                  </Button>
                </Link>
              )}
            </div>
          ) : (
            <div className={classNames("mt-4", styles.buttonWrapper)}>
              <Button
                disabled={true}
                className={classNames("btn btn-primary")}
                style={{ padding: "10px 30px", borderRadius: "20px" }}
              >
                <span>Applied</span>
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default JobSummary;
