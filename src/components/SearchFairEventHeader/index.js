import React from "react";
import styles from "./SearchFairEventHeader.module.scss";
import classNames from "classnames";
import NewLineToBr from "../NewLineToBr";
// import {AspectRatio} from "react-aspect-ratio";
import Link from "next/link";

const SearchFairEventHeader = ({ title, image, ratio, style }) => {
  return (
    <div
      className={classNames("d-flex flex-column", styles.searchJobFair, style)}
    >
      <div className={classNames("w-100", styles.leftBox)}>
        {/* <AspectRatio ratio={ratio ? ratio : "1120/398"}> */}
          <div
            style={{ backgroundImage: "url(" + `${image}` + ")" }}
            className={classNames(
              "d-flex flex-column justify-content-end w-100",
              styles.carouselBg
            )}
          >
            <div className={styles.textHead}>
              <NewLineToBr>{title}</NewLineToBr>
            </div>
          </div>
        {/* </AspectRatio> */}
        <div className={styles.triangle}>
          <span>fair</span>
        </div>
      </div>
    </div>
  );
};

export default SearchFairEventHeader;
