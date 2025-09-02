import React from "react";
import styles from "./SlideJobFairItem.module.scss";
import classNames from "classnames";
import Link from "next/link";
import { Spinner } from "react-bootstrap";

const SlideJobFairItem = (props) => {
  const {
    title,
    typeIdx,
    image,
    link,
    file,
    loader = true,
    location,
    date,
  } = props;
  const EndDate = new Date(parseInt(date));
  const formattedEndDate =
  date === null
      ? "-"
      : `${EndDate.getFullYear()}/${
          EndDate.getMonth() + 1
        }/${EndDate.getDate()}`;
  return (
    <Link href={link}>
      <div className={classNames(styles.itemBox)}>
        <div className={classNames(styles.leftBox)}>
          {loader && (
            <Spinner
              className={classNames(styles.cardLoader)}
              animation="border"
              variant="primary"
            />
          )}
          <img draggable={false} src={file?.image1 ?? image} alt={title} />
        </div>

        <div style={{ width: "100%" }}>
          <div className={styles.textItem}>
            <p>{title}</p>
            {typeIdx === 0 || typeIdx === 2 ? (
              <>
                {" "}
                <p>
                  <span> Event Location: </span>
                  <span> {location}</span>
                </p>
                <p>
                  <span> Application deadline: </span>
                  <span> {formattedEndDate} </span>
                </p>
              </>
            ) : (
              ""
            )}
          </div>
          <div style={{ textAlign: "end" }}>
            <span className={classNames(styles.apply)}>Apply</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default SlideJobFairItem;
