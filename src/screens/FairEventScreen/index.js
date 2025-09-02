import classNames from "classnames";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useMemo, useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { AiOutlineFileImage } from "react-icons/ai";
import { BiCategoryAlt } from "react-icons/bi";
import { FaLanguage } from "react-icons/fa";
import { MdDateRange, MdLocationOn } from "react-icons/md";
import Breadcrumbs from "~/components/Breadcrumbs";
import CompanyFairJob from "~/components/CompanyFairJob";
import DateMemo from "~/components/DateMemo";
import FairEventTabNavigation from "~/components/FairEventTabNavigation";
import { BHID6203 } from "~/components/Job/JobTabNavigation/JobInformation/BHID6203SelectionEvent";
import LoadingPage from "~/components/LoadingPage";
import SpinnerApply from "~/components/LoadingPage/SpinnerApply";
import ModalRedirect from "~/components/Onboarding/Modal/Redirect";
import ScrollToSpecificId from "~/components/ScrollToSpecificId";
import UserContext from "~/context/UserContext";
import useJobOrder from "~/hook/useJobOrder";
import useListJobOrder from "~/hook/useListJobOrder";
import { removeBigBrackets } from "~/utils/util";
import withAuth from "~/utils/withAuth";
import withLayout from "~/utils/withLayout";
import styles from "./FairEventScreen.module.scss";

function isPromotion(status) {
  return status === "promotion";
}

const JobException = ["/fair-event/3989"];

const FairEventScreen = () => {
  const { signedIn, isProcessing, getOnboardingStatus } =
    useContext(UserContext);
  const router = useRouter();
  const asPath = router.asPath;
  const { status } = router.query;
  // Decoded URL
  const url = decodeURIComponent(router.asPath);

  // Extract `id` and `nmk` from the URL
  const fairEventIdMatch = url.match(/\/fair-event\/(\d+)/);
  const fairtypeMatch = url.match(/fairtype=([^&]+)/);

  const fairEventId = fairEventIdMatch ? fairEventIdMatch[1] : null;
  const fairtype = fairtypeMatch ? fairtypeMatch[1] : null;

  // For Tabs
  const [activeTab, setActiveTab] = useState("eventDescription");

  useEffect(() => {
    if (JobException.indexOf(router.asPath) >= 0) {
      router.push(router.asPath + "/?status=promotion");
    } else {
      if (isProcessing !== null && !isProcessing) {
        if (!isPromotion(status) && !signedIn) {
          router.push({
            pathname: "/",
            query: {
              showModal: "signUp",
              ref: router.asPath,
            },
          });
        }
      }
    }
  }, [isProcessing]);

  const [filters, setFilters] = useState([
    {
      key: "customText7",
      value: fairEventId,
    },
  ]);
  const [companyJobs, setCompanyJobs] = useState({});

  useEffect(() => {
    if (fairEventId) {
      setFilters([
        {
          key: "customText7",
          value: fairEventId,
        },
      ]);
    }
  }, [fairEventId]);

  const fields = useMemo(() => {
    return [
      "benefits",
      "customText1",
      "customText6",
      "customText7",
      "customText8",
      "customText9",
      "customText10",
      "customText12",
      "customText13",
      "customText15",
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
      "correlatedCustomTextBlock1",
    ].toString();
  });

  const fairEvent = useJobOrder({ id: fairEventId, fields });
  const [datememos, setDatememos] = useState([]);
  const [isApplied, setIsApplied] = useState(false);

  const handleDateMemos = (data) => {
    setDatememos(data);
  };

  useEffect(() => {
    if (datememos.length > 0) {
      for (let memo in datememos) {
        if (datememos[memo].isApply) {
          setIsApplied(true);
          break;
        }
      }
    }
  }, [JSON.stringify(datememos)]);

  const { jobs } = useListJobOrder(undefined, filters, [], 100, 0, fields);
  useEffect(() => {
    if (Array.isArray(jobs) && jobs.length > 0) {
      const comJobs = {};
      jobs.forEach((job) => {
        let comId = job.customText10;
        if (comJobs[comId]) {
          comJobs[comId].push(job);
        } else {
          comJobs[comId] = [job];
        }
      });
      setCompanyJobs(comJobs);
    }
  }, [jobs]);

  // render company list
  const renderCompanyFairJob = () => {
    const renderItem = [];
    if (Array.isArray(jobs) && jobs.length > 0) {
      for (const comId in companyJobs) {
        renderItem.push(
          <CompanyFairJob key={`com_id_${comId}`} jobs={companyJobs[comId]} />
        );
      }
      return renderItem;
    }
    return <div>There is no company list</div>;
  };

  // Implementation of breadcrumbs
  const items = [{ name: "Home", path: "/" }];

  if (fairtype === "jp-native") {
    items.push(
      {
        name: "日本人・海外大生はこちら",
        path: "/job-event/japanese_speakers",
      },
      { name: "Fair event list", path: `/search-job/fair-list&${fairtype}` },
      {
        name: fairEvent?.job?.title ?? "",
      }
    );
  } else if (fairtype === "cj-japan") {
    items.push(
      {
        name: "Foreign students living in Japan",
        path: "/job-event/international_student_studying_in_japan",
      },
      { name: "Fair event list", path: `/search-job/fair-list&${fairtype}` },
      {
        name: fairEvent?.job?.title ?? "",
      }
    );
  } else if (fairtype === "cj-international") {
    items.push(
      {
        name: "Students Worldwide",
        path: "/job-event/students_worldwide",
      },
      { name: "Fair event list", path: `/search-job/fair-list&${fairtype}` },
      {
        name: fairEvent?.job?.title ?? "",
      }
    );
  } else {
    items.push({
      name: fairEvent?.job?.title ?? "",
    });
  }

  const EndDate = new Date(parseInt(fairEvent?.job?.dateEnd));
  const formattedEndDate =
    fairEvent?.job?.dateEnd === null
      ? "-"
      : `${EndDate.getFullYear()}/${
          EndDate.getMonth() + 1
        }/${EndDate.getDate()}`;

  // Define the order of the tabs
  const tabsOrder = ["eventDescription", "eventInformation", "company"];

  // Find the index of the active tab
  const activeTabIndex = tabsOrder.indexOf(activeTab);

  // Handle previous and next buttons
  const handlePrev = () => {
    if (activeTabIndex > 0) {
      setActiveTab(tabsOrder[activeTabIndex - 1]);
    }
    scrollToRespectiveID("jobAllDescription");
  };

  const handleNext = () => {
    if (activeTabIndex < tabsOrder.length - 1) {
      setActiveTab(tabsOrder[activeTabIndex + 1]);
    }
    scrollToRespectiveID("jobAllDescription");
  };

  // Images
  const imageSrc = fairEvent?.job?.files?.fair_image;

  // Function to handle the button click and scroll to the respective ID
  const scrollToRespectiveID = (id) => {
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const elementRect = targetElement.getBoundingClientRect();
      const absoluteElementTop = elementRect.top + window.pageYOffset;
      const offset = 100; // Adjust this value to set the desired space from the top

      // Scroll to the element position with a little bit of space from the top
      window.scrollTo({ top: absoluteElementTop - offset, behavior: "smooth" });
    }
  };
  // Modal to show apply button
  const [showModal, setShowModal] = useState(false);
  const [showOnboardingRedirectModal, setShowOnboardingRedirectModal] =
    useState(false);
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
  // Check whether it has child order or not
  const hasNoChild = fairEvent?.job?.customTextBlock4 === null;
  // check whether it it event or not
  const isEmploymentType = fairEvent?.job?.employmentType === "EVENT";

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);

  useEffect(() => {
    setTimeout(() => {
      setShow(true);
    }, 1000);
  }, []);

  const renderContent = () => {
    return (
      <>
        {/* --------------Display Modal Box on the specific fair event--------------- */}
        {fairEventId === process.env.NEXT_PUBLIC_FAIR_EVENT && (
          <Modal show={show} onHide={handleClose}>
            <div className={styles.modalVideoPopUp}>
              <Modal.Header closeButton>
                <Modal.Title>
                  【参加プロセス】Connect Job Career Event for 海外大生
                </Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <div className="embed-responsive embed-responsive-16by9">
                  <iframe
                    className="embed-responsive-item"
                    src="https://www.youtube.com/embed/v0GhEOzsVm0"
                    title="YouTube Video"
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                    frameBorder="0"
                    allowFullScreen
                  />
                </div>
              </Modal.Body>
            </div>
          </Modal>
        )}
        {/* ----------------------------------Modal if onboarding status is not true-------------------- */}
        <ModalRedirect
          showOnboardingRedirectModal={showOnboardingRedirectModal}
          handleModalClose={handleModalClose}
        />
        <ScrollToSpecificId />
        <Head>
          <title>Fair Event - Connect Job</title>
        </Head>
        <div className={classNames("container-padding", styles.fairEvent)}>
          <Breadcrumbs items={items} />
          <div
            style={{
              textAlign: "center",
              background: "rgba(235, 81, 14, 0.9)",
            }}
          >
            {fairEvent.loadingImages === true ? (
              imageSrc ? (
                <Image
                  src={imageSrc}
                  alt="fair_image"
                  width={1920}
                  height={800}
                  layout="responsive"
                  objectFit="contain"
                  srcSet={`
                    ${imageSrc} 1920w,
                    ${imageSrc} 1280w,
                    ${imageSrc} 640w
                  `}
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              ) : (
                <AiOutlineFileImage />
              )
            ) : (
              <LoadingPage isEventImage={true} />
            )}
          </div>
          {/* -------------Event-details------------- */}
          <div>
            <div className={classNames(styles.eventDetailContentSection)}>
              {/* ------------Event Salary/date...section----------- */}
              <div className={classNames(styles.eventDateSection)}>
                <div>
                  <span>
                    {" "}
                    <MdLocationOn
                      style={{ width: "20px", height: "20px" }}
                    />{" "}
                  </span>
                  <span>
                    <h6>Event Location</h6>
                    <p>{fairEvent?.job?.customText1} </p>
                  </span>
                </div>
                <div>
                  <span>
                    {" "}
                    <MdDateRange
                      style={{ width: "20px", height: "20px" }}
                    />{" "}
                  </span>
                  <span>
                    <h6>Application Deadline</h6>
                    <p>{formattedEndDate} </p>
                  </span>
                </div>
                <div>
                  <span>
                    <FaLanguage
                      style={{ width: "20px", height: "20px" }}
                    />{" "}
                  </span>
                  <span>
                    <h6>Language Requirement</h6>
                    <p>
                      {" "}
                      <p>
                        {fairEvent?.job?.customText22 != null
                          ? removeBigBrackets(fairEvent?.job?.customText22)
                          : ""}{" "}
                      </p>
                    </p>
                  </span>
                </div>
                <div>
                  <span>
                    {" "}
                    <BiCategoryAlt
                      style={{ width: "20px", height: "20px" }}
                    />{" "}
                  </span>
                  <span>
                    <h6>Position</h6>
                    <p>
                      {fairEvent?.job?.customText20 != null
                        ? removeBigBrackets(fairEvent?.job?.customText20)
                        : ""}
                    </p>
                  </span>
                </div>
              </div>
              <div>
                <Button
                  onClick={handleModalShow}
                  disabled={status1 === null}
                  style={{ padding: "10px 30px", borderRadius: "20px" }}
                >
                  {status1 === null ? (
                    <SpinnerApply />
                  ) : isApplied ? (
                    "Applied"
                  ) : (
                    "Apply"
                  )}
                </Button>
              </div>
            </div>
          </div>
          {/* -----------------------Event Tab Section---------------------------- */}
          <section id="jobAllDescription" className={styles.jobAllDescription}>
            <FairEventTabNavigation
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
            {/* --------------------Event Description Tab------------------------- */}
            {activeTab === "eventDescription" && (
              <>
                {router.query.fairEventId ===
                process.env.NEXT_PUBLIC_SELECTION_EVENT_DESCRIPTION_UPDATE ? (
                  BHID6203()
                ) : (
                  <div className={classNames(styles.fairDescription)}>
                    <p
                      dangerouslySetInnerHTML={{
                        __html: fairEvent?.job?.description,
                      }}
                    ></p>
                  </div>
                )}
              </>
            )}
            {activeTab === "eventInformation" && (
              <div className={classNames(styles.jobInformation)}>
                {/* ---------------------Application Requirements------------ */}
                {fairEvent?.job?.correlatedCustomTextBlock1 && (
                  <div className={classNames(styles.processRequirements)}>
                    <h6>Application requirements</h6>
                    <p>{fairEvent?.job?.customText15}</p>
                    <p
                      dangerouslySetInnerHTML={{
                        __html:
                          fairEvent?.job?.correlatedCustomTextBlock1 ?? "",
                      }}
                    ></p>
                  </div>
                )}
                {/* ------------------Selection Process------------ */}
                <div className={classNames(styles.processRequirements)}>
                  <h6>Selection Process</h6>

                  {fairEvent?.job?.files?.selection_process && (
                    <img
                      className={styles.fairLogo}
                      alt="selection_process"
                      src={fairEvent?.job?.files?.selection_process}
                    />
                  )}

                  <p
                    dangerouslySetInnerHTML={{
                      __html: fairEvent?.job?.customTextBlock5,
                    }}
                  ></p>
                </div>
                {/* ---------------------Language Level----------- */}
                {(fairEvent?.job?.customText8 != null ||
                  fairEvent?.job?.customText12 != null) && (
                  <div className={classNames(styles.processRequirements)}>
                    <h6>Language Level</h6>

                    {fairEvent?.job?.customText8 &&
                      fairEvent?.job?.customText9 && (
                        <p>{`${fairEvent?.job?.customText8} : ${fairEvent?.job?.customText9}`}</p>
                      )}
                    {fairEvent?.job?.customText12 &&
                      fairEvent?.job?.customText13 && (
                        <p
                          style={{ marginTop: "-20px" }}
                        >{`${fairEvent?.job?.customText12} : ${fairEvent?.job?.customText13}`}</p>
                      )}
                  </div>
                )}
              </div>
            )}
            {activeTab === "company" && (
              <div className={styles.companyInfo}>
                {isApplied ? (
                  renderCompanyFairJob()
                ) : (
                  <p>
                    Please apply to this event first to see company and Job
                    list.{" "}
                    <a href="#applyfair" className={styles.clickhere}>
                      Click here to apply
                    </a>{" "}
                  </p>
                )}
              </div>
            )}
          </section>
          {/* -----------------Static Notification Part ---------------- */}
          <section id="dateMemo">
            <DateMemo
              title="Apply for the Event"
              job={fairEvent.job}
              isEvent={true}
              handleDateMemos={handleDateMemos}
              handlePrev={handlePrev}
              handleNext={handleNext}
              activeTabIndex={activeTabIndex}
              tabsOrder={tabsOrder}
              showModal={showModal}
              handleModalClose={handleModalClose}
              handleModalShow={handleModalShow}
              isEmploymentType={isEmploymentType}
              hasNoChild={hasNoChild}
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

const headerType = "normal";
export default withAuth(withLayout(FairEventScreen, headerType), false, true);
