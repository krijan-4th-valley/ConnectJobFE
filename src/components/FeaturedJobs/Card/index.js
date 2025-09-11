import { useEffect, useState } from "react";
import classNames from "classnames";
import Link from "next/link";
import { Button } from "react-bootstrap";
import { useMediaQuery } from "react-responsive";
import TruncateWord from "~/components/TruncateWord";

import styles from "../FeaturedJobs.module.scss";

const JobCard = ({ data, index, typeId }) => {
  const isMobile = useMediaQuery({ maxWidth: 991 });
  const [tags, setTags] = useState([]);
  const urls = {
    "mid career-business": "mid-career-business",
    "mid career-Engineer": "mid-career-engineer",
  };

  // let truncateCustomText19 = customText19 && (
  //   <TruncateWord text={customText19} maxLength="15" />
  // );

  const featuredJobs = () => (
    <div
      className={classNames(
        styles.cardList,
        "col-12 col-sm-12 col-md-12 col-lg-6 col-xl-6 col-xxl-4"
      )}
      style={{ display: isMobile && index > 2 ? "none" : "block" }}
      key={index}
    >
      <div className={`${styles.card} `}>
        {" "}
        <div className={classNames("row", styles.cardInner)}>
          <div className={`${styles.cardLeftBody} col-2`}>
            <div className={styles.cardImageWrapper}>
              {" "}
              <img
                src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/logo.svg`}
                alt={data.title || ""}
                className={styles.cardImage}
              />
            </div>
          </div>
          <div className={`${styles.cardMidBody} col-2`}>
            <div> {data.category} </div>
            <span className={styles.cardFontSmall}> {data.location} </span>
          </div>

          <div className={`${styles.cardRightBody} col-8`}>
            <span className={styles.cardFontSmall}> {data.is_latest} </span>
            <div className={styles.cardApplyButton}>
              <Button> Apply </Button>
            </div>
            <div>
              <h5 className={classNames(styles.cardJobTitle, styles.truncate)}>
                {data.title}
              </h5>
            </div>
            <div className={styles.cardCategory}>
              {tags.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>{" "}
          </div>
        </div>
      </div>
    </div>
  );

  // for midcareer and midcareer high class return link
  const getHref = () => {
    const params = "test";
    if (typeId === 3 || typeId === 4) {
      return "";
    } else {
      return `job-detail/${data.id}?ref=${params}`;
    }
  };
  return (
    <>
      <Link href={getHref()}>{featuredJobs()}</Link>
    </>
  );
};

export default JobCard;
