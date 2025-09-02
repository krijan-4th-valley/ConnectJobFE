import { useEffect, useState } from "react";
import classNames from "classnames";
import Link from "next/link";
import { Button } from "react-bootstrap";
import { useMediaQuery } from "react-responsive";
import TruncateWord from "~/components/TruncateWord";
import useListEntityFile from "~/hook/useListEntityFile";
import { getJobOrderLink } from "~/utils/util";
import styles from "../FeaturedJobs.module.scss";

const JobCard = ({ data, index, typeId }) => {
  const isMobile = useMediaQuery({ maxWidth: 991 });
  const [tags, setTags] = useState([]);
  const urls = {
    "mid career-business": "mid-career-business",
    "mid career-Engineer": "mid-career-engineer",
  };
  let {
    id,
    title,
    customText10,
    customText19,
    customText20,
    customText22,
    customText40,
    customText24,
  } = data;
  let location = customText40 && customText40.slice(1, -1);
  let params = customText24 && urls[customText24.slice(1, -1)];
  let truncateCustomText19 = customText19 && (
    <TruncateWord text={customText19} maxLength="15" />
  );
  useEffect(() => {
    const listTag = [];
    if (customText20) {
      listTag.push(customText20.slice(1, -1));
    }
    if (customText19) {
      listTag.push(truncateCustomText19);
    }
    if (customText22) {
      listTag.push(customText22.slice(1, -1));
    }

    setTags(listTag);
  }, [data]);
  const { files } = useListEntityFile({
    entityId: id,
    entityType: "JobOrder",
    fileType: "[image]company logo",
  });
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
                src={
                  files?.company_logo
                    ? files.company_logo
                    : `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/logo.svg`
                }
                alt={title}
                className={styles.cardImage}
              />
            </div>
          </div>
          <div className={`${styles.cardMidBody} col-2`}>
            <div> {customText10} </div>
            <span className={styles.cardFontSmall}> {location} </span>
          </div>

          <div className={`${styles.cardRightBody} col-8`}>
            <span className={styles.cardFontSmall}> Featured ! </span>
            <div className={styles.cardApplyButton}>
              <Button> Apply </Button>
            </div>
            <div>
              <h5 className={classNames(styles.cardJobTitle, styles.truncate)}>
                {title}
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
  
  const link = getJobOrderLink(data);
  // for midcareer and midcareer high class return link
  const getHref = () => {
    if (typeId === 3 || typeId === 4) {
      return link;
    } else {
      return `job-detail/${id}?ref=${params}`;
    }
  };
  return (
    <>
      <Link href={getHref()}>{featuredJobs()}</Link>
    </>
  );
};

export default JobCard;
