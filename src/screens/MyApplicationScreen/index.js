import { default as classNames, default as classnames } from "classnames";
import Head from "next/head";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import Spinner from "react-bootstrap/Spinner";
import XDate from "xdate";
import UserContext from "~/context/UserContext";
import useListJobSubmission from "~/hook/useListJobSubmission";
import { getJobOrder } from "~/services/searchJob";
import withAuth from "~/utils/withAuth";
import withLayout from "~/utils/withLayout";
import styles from "./styles.module.scss";

function Page() {
  const { attributes, checkStatus } = useContext(UserContext);
  const [url, setUrl] = useState({});

  const where = attributes?.id ? `candidate = ${attributes?.id}` : undefined;

  const { loading, listJobSubmission } = useListJobSubmission(
    where,
    "jobOrder,id,status",
    100,
    true
  );

  // Check Onboarding Status
  useEffect(() => {
    checkStatus();
  }, []);

  const translateStatus = (status) => {
    switch (status) {
      // In Selection / Lottery Process
      case "Submission":
      case "Not eligible":
      case "Under consideration":
        return "In Selection";
      // Announcement of the next step will be / was sent by email.
      case "Eligible":
      case "Submitted to Sales Rep":
      case "Adjusting Interview schedule":
      case "Client Submission":
        return "Announcement of the next step will be / was sent by email.";
      // -
      case "Invited to Client test":
        return "-";
      // Cancelled
      case "Candidate Not Interested":
        return "Cancelled";
      // We did not confirm your presence in the event. Please feel free to contact us if you have any inquiry.
      case "Candidate No Show":
        return "We did not confirm your presence in the event. Please feel free to contact us if you have any inquiry.";
      // Offer
      case "Offer Extended":
      case "Offer Declined":
      case "Offer Accepted":
      case "Placed":
        return "Offer";
      // Thank you for participating.
      case "Event Attended":
        return "Thank you for participating.";
      // Pre-screening
      case "Pre-int (attended)":
      case "Coding test - sent":
      case "Coding test - done":
      case "Written test - sent":
      case "Written test - done":
      case "Int Practice (attended)":
        return "Pre-screening";
      // Interview
      case "1st Int - invite sent":
      case "1st Int - scheduled":
      case "1st Int - wait for result":
      case "2nd Int - invite sent":
      case "2nd Int - scheduled":
      case "2nd Int - wait for result":
      case "3rd Int - invite sent":
      case "3rd Int - scheduled":
      case "3rd Int - wait for result":
      case "Final Int - invite sent":
      case "Final Int - scheduled":
      case "Final Int - wait for result":
        return "Interview";
      // Unselected
      case "Sales Rep Rejected":
      case "Client Rejected（CV）":
      case "Client Rejected（Test）":
      case "Client Rejected（Interview）":
      case "Candidate Cancelled":
        return "Unselected";
      default:
        return "";
    }
  };

  useEffect(() => {
    listJobSubmission.forEach(async (item) => {
      const id = item["jobOrder"]["id"];
      const fields = "id,customText6";
      const job = await getJobOrder({ id, fields });
      const orderType = job["data"]["getJobOrder"]["customText6"];

      if (orderType === "FAIR_EVENT") {
        setUrl((urls) => ({
          ...urls,
          [id]: "fair-event",
        }));
      } else {
        setUrl((urls) => ({
          ...urls,
          [id]: "job-detail",
        }));
      }
    });
  }, [listJobSubmission]);

  const formatDate = (date) => {
    return new XDate(date).toString("yyyy MMdd");
  };

  const memberName = `${attributes?.firstName ?? ""} ${
    attributes?.middleName + " " ?? ""
  }${attributes?.lastName ?? ""}`;

  if (loading || attributes?.id === undefined) {
    return (
      <div className="text-center">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{"My application"}</title>
      </Head>
      <div className={classnames("container", styles.pageContent)}>
        <div className={styles.title}>{"My Application"}</div>
        <div className={styles.columnWrapper}>
          <div className={styles.nameRow}>
            <div className={styles.name}>{"Name"}</div>
            <div className={styles.nameValue}>{memberName}</div>
          </div>
        </div>
        <div className={styles.tableWrapper}>
          <div className={styles.tableApply}>
            <div className={styles.firstRow}>
              <div className={styles.first}>{"Apply Date"}</div>
              <div className={classNames(styles.second)}>{"Campaign Name"}</div>
              <div className={classNames(styles.third)}>{"Status"}</div>
            </div>
            {listJobSubmission.map((item, index) => (
              <div key={index} className={styles.rowItem}>
                <div className={styles.first}>
                  {formatDate(new Date(Number(item.dateAdded)))}
                </div>
                <div className={classNames(styles.second)}>
                  <Link
                    href={`/${url[item?.jobOrder?.id]}/${item?.jobOrder?.id}`}
                  >
                    <a className={styles.secondDecor}>
                      <span className="w-100 word-break text-wrap">
                        {item?.jobOrder?.title ?? ""}
                      </span>
                    </a>
                  </Link>
                </div>
                <div className={classNames(styles.third)}>
                  <span className="word-break text-wrap">
                    {translateStatus(item.status)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.buttonWrapper}>
          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={classNames(styles.backTopBtn, "btn")}
          >
            <span className={styles.btnText}>{"Back To Top"}</span>
          </button>
        </div>
      </div>
    </>
  );
}
export default withAuth(withLayout(Page), true, true);
