import classNames from "classnames";
import { FaArrowRight } from "react-icons/fa";
import styles from "./JobEvent.module.scss";
import Link from "next/dist/client/link";

const JobEvent = (props) => {
  const { jobEventData, midCareer } = props;
  return (
    <div
      className={classNames(
        "d-flex flex-column justify-content-between cursor-pointer",
        styles.jobColumnMidCareer
      )}
    >
      <div className={classNames("row justify-content-center", styles.card)}>
        {Array.isArray(jobEventData) &&
          jobEventData.map((data, i) => (
            <Link key={i} href={data.jobEventLink} passHref>
              <a
                style={{ textDecoration: "none" }}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  midCareer
                    ? classNames(
                        "col-12 col-sm-6 col-md-6 col-lg-6",
                        styles.cardList
                      )
                    : classNames(
                        "col-12 col-sm-6 col-md-6 col-lg-4",
                        styles.cardList
                      )
                }
              >
                <div
                  className={classNames(
                    "d-flex flex-column",
                    midCareer ? styles.cardContent : styles.cardContent
                  )}
                >
                  <span>{data.name}</span>
                  <span>{data.paragraphText}</span>
                  <span>
                    <span>{data.text1}</span>
                    <span className={styles.cardArrow}>
                      <FaArrowRight />
                    </span>
                  </span>
                </div>
              </a>
            </Link>
          ))}
      </div>
    </div>
  );
};

export default JobEvent;
