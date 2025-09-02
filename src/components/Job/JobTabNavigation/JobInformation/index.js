import classNames from "classnames";
import { useRouter } from "next/navigation";
import "react-multi-carousel/lib/styles.css";
import { BHID6203 } from "./BHID6203SelectionEvent";
import styles from "./JobInformation.module.scss";

const JobInformation = (props) => {
  const { job, isTalkSessionEvent } = props;
  const router = useRouter();
  const { query } = router;
  const { id } = query;
  return (
    <div className={classNames("d-flex flex-column", styles.jobInfo)}>
      <div className={styles.jobDescription}>
        {isTalkSessionEvent ? (
          <h2 style={{ marginBottom: "15px", marginTop: "0px" }}>
            Insurance Description
          </h2>
        ) : (
          ""
        )}
        {id === process.env.NEXT_PUBLIC_SELECTION_EVENT_DESCRIPTION_UPDATE ? (
          BHID6203()
        ) : (
          <p dangerouslySetInnerHTML={{ __html: job?.description }}></p>
        )}
      </div>
    </div>
  );
};

export default JobInformation;
