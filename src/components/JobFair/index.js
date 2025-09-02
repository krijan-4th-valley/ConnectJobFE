import React from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./JobFair.module.scss";
import classNames from "classnames";
import Link from "next/link";

const JobFair = (props) => {
  const dispatch = useDispatch();
  const { image, textOver, textUnder } = props;
  return (
    <div
      className={classNames(
        "d-flex flex-column justify-content-center",
        styles.jobColumn
      )}
    >
      <div className={styles.box}>
        <img
          alt=""
          className=""
          src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/feature/kanagawa_top_only.png`}
        />
        <div className={styles.triangle}>
          <span>fair</span>
        </div>
      </div>
      <div className={styles.fairTitle}>
        <Link href="/">
          <a>
            【国内留学生向け】Work in Kanagawa Online
            Fair/外国人留学生向けWEB合同会社説明会
          </a>
        </Link>
      </div>
    </div>
  );
};

export default JobFair;
