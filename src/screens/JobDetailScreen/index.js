import classNames from "classnames";
import Head from "next/head";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import { Spinner } from "react-bootstrap";
import Breadcrumbs from "~/components/Breadcrumbs";
import DateMemo from "~/components/DateMemo";
import JobSummary from "~/components/Job/JobSummary";
import JobTabNavigation from "~/components/Job/JobTabNavigation";
import CompanyInfo from "~/components/Job/JobTabNavigation/CompanyInfo";
import JobInformation from "~/components/Job/JobTabNavigation/JobInformation";
import ModalRedirect from "~/components/Onboarding/Modal/Redirect";
import ScrollToSpecificId from "~/components/ScrollToSpecificId";
import { fields, JobException } from "~/constant/jobDetailScreenFields";
import UserContext from "~/context/UserContext";
import useJobOrder from "~/hook/useJobOrder";
import useListJobSubmission from "~/hook/useListJobSubmission";
import {
  acceptCategory,
  acceptFresher,
  acceptMidCareerCategory,
  acceptMidCategory,
  dataEventMap,
  dataFresherMap,
  isEvent,
  isMidCareerHighClassMap,
} from "~/utils/breadCrumbsConstant";
import withAuth from "~/utils/withAuth";
import withLayout from "~/utils/withLayout";
import styles from "./JobDetailScreen.module.scss";

function isPromotion(status) {
  return status === "promotion";
}

const JobDetailScreen = () => {
  const { signedIn, isProcessing, attributes } = useContext(UserContext);
  const router = useRouter();
  const {
    asPath,
    query: { id, ref, status },
  } = router;
  const [datememos, setDatememos] = useState([]);

  const { listJobSubmission } = useListJobSubmission(
    `jobOrder='${id}' AND candidate=${attributes.id}`,
    "candidate,jobOrder",
    100,
    true
  );

  const handleDateMemos = (data) => {
    setDatememos(data);
  };

  // For Tabs
  const [activeTab, setActiveTab] = useState("jobDescription");

  const isEventType = isEvent(ref);
  // const type = asPath.slice(asPath.indexOf("&") + 1);
  // let finalType = "";

  // Define the order of the tabs
  const tabsOrder = ["jobDescription", "jobInformation", "company"];

  // Find the index of the active tab
  const activeTabIndex = tabsOrder.indexOf(activeTab);

  // Handle previous and next buttons
  const handlePrev = () => {
    if (activeTabIndex > 0) {
      setActiveTab(tabsOrder[activeTabIndex - 1]);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNext = () => {
    if (activeTabIndex < tabsOrder.length - 1) {
      setActiveTab(tabsOrder[activeTabIndex + 1]);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Modal to show apply button
  const [showModal, setShowModal] = useState(false);
  const [showOnboardingRedirectModal, setShowOnboardingRedirectModal] =
    useState(false);
  const { getOnboardingStatus } = useContext(UserContext);
  const [status1, setStatus1] = useState(null);

  const checkStatus = async () => {
    const temp_status = await getOnboardingStatus();
    setStatus1(temp_status);
  };

  useEffect(() => {
    checkStatus();
  }, []);

  const handleModalShow = () => {
    if (!signedIn) {
      // Redirect to "/?showModal=signUp" if not signed in
      // window.location.href = "/?showModal=signUp";
      // Keep promotion status in the URL when redirecting to sign up
      router.push({
        pathname: "/",
        query: {
          showModal: "signUp",
          ref: asPath,
        },
      });
    } else if (status1 === false) {
      setShowOnboardingRedirectModal(true);
    } else {
      setShowModal(true);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setShowOnboardingRedirectModal(false);
  };

  const { job, loading } = useJobOrder({ id, fields });

  useEffect(() => {
    if (JobException.indexOf(asPath) >= 0) {
      if (asPath.includes("?")) {
        router.push(asPath + "&status=promotion");
      } else {
        router.push(asPath + "/?status=promotion");
      }
    } else {
      if (isProcessing !== null && !isProcessing) {
        if (!isPromotion(status) && !signedIn) {
          router.push({
            pathname: "/",
            query: {
              showModal: "signUp",
              ref: asPath,
            },
          });
        }
      }
    }
  }, [isProcessing]);

  if (!job) return null;

  const dataFresher = dataFresherMap[job?.customText24];
  const dataEvent = dataEventMap[job?.customText6];
  const isMidCareerHighClass = isMidCareerHighClassMap[job?.customText23];
  const breadCrumbMidCareerHighClass =
    acceptMidCareerCategory[isMidCareerHighClass];

  const breadCrumbFresher = dataEvent ? acceptFresher[dataFresher] : undefined;
  const breadcumbEvent = dataEvent ? acceptCategory[dataEvent] : undefined;
  const breadcumbMid = dataFresher ? acceptMidCategory[dataFresher] : undefined;

  const breadcrumbs = [{ name: "Home", path: "/" }];

  if (breadcumbMid || breadCrumbMidCareerHighClass) {
    breadcrumbs.push(
      {
        name: breadCrumbMidCareerHighClass,
        path: `/job-event/${isMidCareerHighClass}`,
      },
      {
        name: breadcumbMid,
        path: `/search-job/${isMidCareerHighClass}&${dataFresher}`,
      }
    );
  } else if (breadcumbEvent !== "Talk-Session event list") {
    const commonCrumbs = [
      {
        name: breadCrumbFresher,
        path: `/job-event/${getFresherPath(breadCrumbFresher)}`,
      },
      { name: breadcumbEvent, path: `/search-job/${dataEvent}&${dataFresher}` },
    ];

    breadcrumbs.push(...commonCrumbs);
  }

  breadcrumbs.push({ name: job.title });

  function getFresherPath(breadcrumb) {
    switch (breadcrumb) {
      case "Foreign students living in Japan":
        return "/international_student_studying_in_japan";
      case "日本人・海外大生はこちら":
        return "/japanese_speakers";
      default:
        return "/students_worldwide";
    }
  }

  // Check whether it has child order or not
  const hasNoChild = job.customTextBlock4 === null;
  // check whether it it event or not
  const isEmploymentType = job?.employmentType === "EVENT";
  const isTalkSessionEvent = job?.customText6 === "TALK_SESSION_EVENT";

  if (loading)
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

  const renderContent = () => {
    return (
      <>
        <ScrollToSpecificId />
        <Head>
          <title>Job Detail - Connect Job</title>
        </Head>
        <div
          className={classNames("container-padding")}
          style={{ marginTop: "120px" }}
        >
          {ref === "title" ? "" : <Breadcrumbs items={breadcrumbs} />}
          {/* ----------------------------------Modal if onboarding status is not true-------------------- */}
          <ModalRedirect
            showOnboardingRedirectModal={showOnboardingRedirectModal}
            handleModalClose={handleModalClose}
          />
          <section id="jobSummary">
            <JobSummary
              job={job}
              isEvent={isEventType}
              handleModalShow={handleModalShow}
              datememos={datememos}
              hasNoChild={hasNoChild}
              isEmploymentType={isEmploymentType}
              isTalkSessionEvent={isTalkSessionEvent}
              onBoardingStatus={status1}
            />
          </section>
          {/* ---------------------------Tabs Section------------------------------ */}
          {isTalkSessionEvent ? (
            <>
              {/* <div style={{ marginTop: "-60px", marginBottom: "30px" }}> */}
              {/* <h2> Insurance Description</h2> */}
              <hr style={{ margin: "0px" }} />
              <JobInformation
                job={job}
                isTalkSessionEvent={isTalkSessionEvent}
              />
              {/* </div> */}
            </>
          ) : (
            <section
              id="jobAllDescription"
              className={styles.jobAllDescription}
            >
              <JobTabNavigation
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                isEvent={isEventType}
              />
              {activeTab === "jobDescription" && <JobInformation job={job} />}
              {activeTab === "jobInformation" && (
                <div className={classNames(styles.jobInformation)}>
                  {(job?.benefits !== null ||
                    job?.correlatedCustomTextBlock2 !== null) && (
                    <div>
                      <h4>Benefits & Compensations</h4>
                      <p>{job.benefits}</p>
                      <p
                        dangerouslySetInnerHTML={{
                          __html: job?.correlatedCustomTextBlock2,
                        }}
                      ></p>
                    </div>
                  )}
                  {(job?.customText15 !== null ||
                    job?.correlatedCustomTextBlock1 !== null) && (
                    <div>
                      <h4>Application Requirements</h4>
                      <p>{job.customText15}</p>
                      <p
                        dangerouslySetInnerHTML={{
                          __html: job?.correlatedCustomTextBlock1 ?? "",
                        }}
                      ></p>
                    </div>
                  )}
                  {job?.customTextBlock5 !== null && (
                    <div>
                      <h4>Selection Process</h4>
                      {job?.files?.selection_process && (
                        <img
                          className={styles.fairLogo}
                          alt="selection_process"
                          src={job?.files?.selection_process}
                        />
                      )}

                      <p
                        dangerouslySetInnerHTML={{
                          __html: job?.customTextBlock5,
                        }}
                      ></p>
                    </div>
                  )}
                  {(job?.customText8 !== null ||
                    job?.customText12 !== null) && (
                    <div>
                      <h4>Language Level</h4>
                      {job?.customText8 && job?.customText9 && (
                        <p>{`${job?.customText8} : ${job?.customText9}`}</p>
                      )}
                      {job?.customText12 && job?.customText13 && (
                        <p>{`${job?.customText12} : ${job?.customText13}`}</p>
                      )}
                    </div>
                  )}
                </div>
              )}
              {activeTab === "company" && <CompanyInfo jobOrder={job} />}
            </section>
          )}
          {/* -----------Date Memo----------------------------- */}
          <section id="dateMemo" className={styles.dateMemo}>
            <DateMemo
              title={isEventType ? "Date memo" : ""}
              job={job}
              isEvent={isEventType}
              handlePrev={handlePrev}
              handleNext={handleNext}
              activeTabIndex={activeTabIndex}
              tabsOrder={tabsOrder}
              showModal={showModal}
              handleModalClose={handleModalClose}
              handleModalShow={handleModalShow}
              handleDateMemos={handleDateMemos}
              listJobSubmission={listJobSubmission}
              hasNoChild={hasNoChild}
              isEmploymentType={isEmploymentType}
              isTalkSessionEvent={isTalkSessionEvent}
              onBoardingStatus={status1}
            />
          </section>
        </div>
      </>
    );
  };

  return (
    <div>
      {!signedIn ? (
        isPromotion(status) ? (
          renderContent()
        ) : (
          <></>
        )
      ) : (
        renderContent()
      )}
    </div>
  );
};

export default withAuth(withLayout(JobDetailScreen), false, true);
