import classNames from "classnames";
import Link from "next/dist/client/link";
import { useContext, useEffect, useMemo, useState } from "react";
import { Button } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import { useTranslation } from "react-i18next";
import Skeleton from "react-loading-skeleton";
import "react-multi-carousel/lib/styles.css";
import UserContext from "~/context/UserContext";
import useDateMemo from "~/hook/useDateMemo";
import { notificationData } from "~/mockup/notification";
import Checkbox from "../Fields/Checkbox";
import SpinnerApply from "../LoadingPage/SpinnerApply";
import styles from "./DateMemo.module.scss";
import { newLineBreakData } from "~/utils/util";

const DateMemo = (props) => {
  const {
    title,
    job,
    isEvent,
    handleDateMemos,
    handlePrev,
    handleNext,
    activeTabIndex,
    tabsOrder,
    showModal,
    handleModalClose,
    handleModalShow,
    listJobSubmission,
    isEmploymentType,
    hasNoChild,
    isTalkSessionEvent,
    onBoardingStatus,
  } = props;

  //use in determining whether events is applied or not
  const eventList = [
    "CASUAL_EVENT",
    "TALK_SESSION_EVENT",
    "SELECTION_EVENT",
    "FAIR_EVENT",
  ];
  if (!job) return null;
  const { signedIn } = useContext(UserContext);
  const {
    id,
    customText6,
    customText18,
    customTextBlock4,
    startDate,
    dateEnd,
    customTextBlock2,
  } = job;

  //hide notification part according to id
  const hideNotificationPartId = [4882, 4883, 4890];
  const eachNotificationhideId = hideNotificationPartId.some(
    (element) => element == job.id
  );

  const { loading, dateMemos } = useDateMemo({
    id,
    customText6,
    customText18,
    startDate,
    dateEnd,
    customTextBlock2,
    customTextBlock4,
  });
  const { t } = useTranslation();

  // data pass to JobDetailScreen to determine event status
  const isEvents = eventList.includes(job.customText6);
  if (isEvents) {
    handleDateMemos(dateMemos);
  }

  const isSelectionEvent = job.customText6 === "SELECTION_EVENT";
  const isFairEvent = job.customText6 === "FAIR_EVENT";
  const [selectedJob, setSelectedJob] = useState([]);

  const renderItem = (item, idx) => (
    <div
      key={`apply_item${idx}`}
      className={classNames("row mx-0", styles.row)}
      style={{ padding: "10px 0" }}
    >
      <div className={classNames("col-3 px-0", styles.title)}>{item.date}</div>
      <div
        className={classNames(
          "col-5",
          styles.content,
          styles.modalhorizontalScroller
        )}
        dangerouslySetInnerHTML={{ __html: item.memo }}
      />
      <div className="col-4 d-flex justify-content-center">
        {isSelectionEvent ? (
          <div>
            <input
              type="radio"
              id={`job_${item.id}`}
              name="job_child"
              value={item.id}
              onChange={(e) => {
                setSelectedJob([item.id]);
              }}
              disabled={item.disable}
              checked={selectedJob[0] === item.id || item.isApply}
            />
          </div>
        ) : (
          <Checkbox
            label={""}
            name={`apply_status_${idx}`}
            // style={`col-6 ${styles.checkbox}`}
            onChange={(e) => {
              const checked = e.target.checked;
              if (checked) {
                setSelectedJob(selectedJob.concat([item.id]));
              } else {
                let sJobs = [...selectedJob];
                const itemIndex = sJobs.indexOf(item.id);
                if (itemIndex > -1) {
                  sJobs.splice(itemIndex, 1);
                }
                setSelectedJob(sJobs);
              }
            }}
            disabled={item.disable}
            defaultValue={item.isApply}
            checked={selectedJob[0] === item.id || item.isApply}
          />
        )}
      </div>
    </div>
  );

  // Check whether event is apply or not
  // Even if one event is true, it will display apply to true
  const isEventFilterApply =
    Array.isArray(dateMemos) && dateMemos.some((data) => data.isApply === true);
  // Check whether all the events is true
  const isEventAllApply =
    Array.isArray(dateMemos) &&
    dateMemos.every((data) => data.isApply === true);

  const disableApplyButton = useMemo(() => {
    let result = false;
    try {
      if (!signedIn) {
        return true;
      } else if (eventList.includes(job.customText6)) {
        return selectedJob.length === 0;
      } else {
        for (let index = 0; index < dateMemos.length; index++) {
          const memo = dateMemos[index];
          if (memo.id === id || parseInt(memo.id) === id) {
            return memo.isApply;
          }
        }
      }
    } catch (err) {}
    return result;
  }, [job, dateMemos, selectedJob]);

  let link = `/job-form/${job.id}`;
  if (isSelectionEvent && !hasNoChild) {
    link = `/job-form/${selectedJob[0]}`;
  } else if (selectedJob && selectedJob.length > 0) {
    link = `/job-form/${job.id}?order_id=${selectedJob.toString()}`;
  }

  // Sort by the application dateEnd
  useEffect(() => {
    let i;
    for (i = 0; i < dateMemos.length; i++) {
      dateMemos.sort((a, b) => {
        let dateA = new Date(a.date.slice(-10));
        let dateB = new Date(b.date.slice(-10));
        return dateA - dateB;
      });
    }
  });

  return (
    <>
      <div className={styles.container} id="applyfair">
        {/* Previous and Next Buttons */}
        {isTalkSessionEvent ? (
          ""
        ) : (
          <div className={classNames(styles.navigationButtons)}>
            <button onClick={handlePrev} disabled={activeTabIndex === 0}>
              {activeTabIndex === 0 ? (
                <img src="/icon_arrow_prev_disable.svg" alt="icon_arrow_prev" />
              ) : (
                <img
                  src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/icon_arrow_prev.svg`}
                  alt="icon_arrow_prev"
                />
              )}
            </button>
            <button
              onClick={handleNext}
              disabled={activeTabIndex === tabsOrder.length - 1}
            >
              {activeTabIndex === tabsOrder.length - 1 ? (
                <img src="/icon_arrow_next_disable.svg" alt="icon_arrow_next" />
              ) : (
                <img
                  src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/icon_arrow_next.svg`}
                  alt="icon_arrow_next"
                />
              )}
            </button>
          </div>
        )}
        <>
          {/* ----------------Apply Button------------------------------------ */}
          {loading ? (
            <Skeleton height={20} width={100} />
          ) : (isEmploymentType && !hasNoChild) ||
            onBoardingStatus === false ? (
            <div
              className={classNames(
                "col-12 d-flex justify-content-center",
                isEvent ? "col-md-12 mt-2" : "col-md-12 mb-md-0 mb-5"
              )}
            >
              <Button
                onClick={handleModalShow}
                disabled={onBoardingStatus === null}
                className={classNames("btn btn-primary mt-4 mt-md-0")}
                style={{
                  padding: "10px 30px",
                  borderRadius: "20px",
                  marginBottom: "40px",
                }}
              >
                <span>
                  {onBoardingStatus === null ? (
                    <SpinnerApply />
                  ) : isEventFilterApply ? (
                    "Applied"
                  ) : (
                    "Apply"
                  )}
                </span>
              </Button>
            </div>
          ) : isFairEvent && hasNoChild ? (
            <div
              className={classNames(
                "col-12 d-flex justify-content-center",
                isEvent ? "col-md-12 mt-2" : "col-md-12 mb-md-0 mb-5"
              )}
            >
              <Button
                onClick={handleModalShow}
                className={classNames("btn btn-primary mt-4 mt-md-0")}
                style={{ padding: "10px 30px", borderRadius: "20px" }}
                disabled={onBoardingStatus === null}
              >
                <span>
                  {onBoardingStatus === null ? (
                    <SpinnerApply />
                  ) : isEventFilterApply ? (
                    "Applied"
                  ) : (
                    "Apply"
                  )}
                </span>
              </Button>
            </div>
          ) : (
            <div
              className={classNames(
                "col-12 d-flex justify-content-center",
                isEvent ? "col-md-12 mt-2" : "col-md-12 mb-md-0 mb-5"
              )}
            >
              <Link href={link}>
                <Button
                  // disabled={selectedJob.length > 0 ? false : true}
                  // disabled={disableApplyButton}
                  disabled={
                    onBoardingStatus === null ||
                    !(
                      Array.isArray(listJobSubmission) &&
                      listJobSubmission.length === 0
                    )
                  }
                  className={classNames("btn btn-primary mt-4 mt-md-0")}
                  style={{
                    padding: "10px 30px",
                    borderRadius: "20px",
                    marginBottom: "40px",
                  }}
                >
                  <span>
                    {onBoardingStatus === null ? (
                      <SpinnerApply />
                    ) : Array.isArray(listJobSubmission) &&
                      listJobSubmission.length === 0 ? (
                      "Apply"
                    ) : (
                      "Applied"
                    )}{" "}
                  </span>
                  {/* <span>Apply</span> */}
                </Button>
              </Link>
            </div>
          )}
          {isEmploymentType && (
            <div className={classNames(styles.modalEvent)}>
              {" "}
              <Modal
                show={showModal}
                onHide={handleModalClose}
                style={{ marginTop: "10em" }}
              >
                <Modal.Header style={{ borderBottom: "none" }} closeButton>
                  <Modal.Title>Apply Event</Modal.Title>
                </Modal.Header>
                <span className={classNames(styles.modalInfoText)}>
                  {" "}
                  *{t("apply_event_modal_box.info")}*{" "}
                </span>
                <Modal.Body
                  style={{
                    background: "#fafafa",
                  }}
                >
                  <div
                    id="dateMemo"
                    className={classNames(
                      "d-flex flex-column",
                      styles.dateMemo
                    )}
                  >
                    {eventList.includes(job.customText6) && (
                      <>
                        <div
                          className={classNames(
                            "row mx-0",
                            styles.title,
                            styles.titleHead,
                            styles.row
                          )}
                        >
                          <div
                            className="col-3 px-0"
                            style={{ fontWeight: "bold" }}
                          >
                            Deadline
                          </div>
                          <div className="col-5" style={{ fontWeight: "bold" }}>
                            Memo
                          </div>
                          <div
                            className="col-4 px-0 text-center"
                            style={{ fontWeight: "bold" }}
                          >
                            Apply Status
                          </div>
                        </div>
                        <div className={classNames(styles.modalScroller)}>
                          {loading ? (
                            <div className="text-center">
                              <SpinnerApply />
                            </div>
                          ) : (
                            dateMemos.map((data, idx) => renderItem(data, idx))
                          )}
                        </div>
                      </>
                    )}
                    <div className={styles.registerTitle}>
                      {!signedIn ? (
                        <>
                          Apply from Connect Job,{" "}
                          <Link href="/?showModal=signUp">
                            <a target="_blank">
                              <u>Register for Free!</u>
                            </a>
                          </Link>
                        </>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                </Modal.Body>
                <Modal.Footer style={{ justifyContent: "center" }}>
                  <div>
                    <div
                      className={classNames("row d-flex align-items-center")}
                    >
                      <div
                        className={classNames(
                          "col-12 d-flex justify-content-center",
                          isEvent
                            ? "col-md-12 mt-2 mb-2"
                            : "col-md-12 mb-md-0 mb-5"
                        )}
                      >
                        {loading ? (
                          <Skeleton height={20} width={100} />
                        ) : (
                          <Link href={link}>
                            <Button
                              // disabled={selectedJob.length > 0 ? false : true}
                              disabled={
                                disableApplyButton || onBoardingStatus === null
                              }
                              className={classNames("btn btn-primary")}
                              style={{
                                padding: "10px 30px",
                                borderRadius: "20px",
                              }}
                            >
                              <span>
                                {onBoardingStatus === null ? (
                                  <SpinnerApply />
                                ) : isEventAllApply ? (
                                  "Applied"
                                ) : (
                                  "Apply"
                                )}
                              </span>
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </Modal.Footer>
              </Modal>
            </div>
          )}
        </>
        {/* ----------------Notification Part--------------------------------------------------------------------- */}
        {isTalkSessionEvent ? (
          ""
        ) : (
          <>
            {" "}
            <h2>Notification</h2>
            {eachNotificationhideId ? (
              ""
            ) : job.customText6 === "Placement Job" ||
              job.customText6 === "Fair Job" ||
              job.customText6 === "Selection Job" ? (
              <div
                className={classNames(
                  "d-flex flex-column w-100",
                  styles.notification
                )}
              >
                {/* ---------------------Japanese Content----------- */}
                <p className={styles.lead}>
                  {" "}
                  {notificationData.placementJob.jp.title}{" "}
                </p>
                <p>
                  {newLineBreakData(
                    notificationData.placementJob.jp.description
                  )}
                </p>
                <p className={styles.lead}>
                  {" "}
                  {notificationData.placementJob.jp.title2}{" "}
                </p>
                <p>
                  {newLineBreakData(
                    notificationData.placementJob.jp.description2
                  )}
                </p>
                <p className={styles.lead}>
                  {notificationData.placementJob.jp.title3}
                </p>
                <p>
                  {newLineBreakData(
                    notificationData.placementJob.jp.description3
                  )}
                </p>
                <p className={styles.lead}>
                  {" "}
                  {notificationData.placementJob.jp.conclusion}{" "}
                </p>
                {/* --------------------------English COntent-------------- */}
                <p className={styles.lead}>
                  {notificationData.placementJob.en.title}
                </p>
                <p>
                  {newLineBreakData(
                    notificationData.placementJob.en.description
                  )}
                </p>
                <p> {notificationData.placementJob.en.conclusion} </p>
                <p className={styles.lead}>
                  {notificationData.placementJob.en.title2}
                </p>
                <p>
                  {newLineBreakData(
                    notificationData.placementJob.en.description2
                  )}
                </p>
                <p className={styles.lead}>
                  {notificationData.placementJob.en.title3}
                </p>
                <p>
                  {newLineBreakData(
                    notificationData.placementJob.en.description3
                  )}
                </p>
                <p className={styles.lead}>
                  {" "}
                  {notificationData.placementJob.en.conclusion2}{" "}
                </p>
              </div>
            ) : (
              <div
                className={classNames(
                  "d-flex flex-column w-100",
                  styles.notification
                )}
              >
                <p>{notificationData.event.jp.title}</p>
                <p>{notificationData.event.jp.description}</p>
                <p className={styles.lead}>{notificationData.event.en.title}</p>
                <p>{notificationData.event.en.description}</p>
                <p> {notificationData.event.en.conclusion} </p>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default DateMemo;
