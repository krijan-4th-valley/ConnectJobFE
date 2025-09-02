import React, { useState } from "react";
import styles from "./TopMessageForEmployers.module.scss";
import classNames from "classnames";
import Link from "next/link";

const TopMessageForEmployers = () => {
  return (
    <>
      <div className={classNames("row", styles.topHeader)}>
        <div
          className={classNames(
            "col-md-6",
            "col-lg-6",
            "col-12",
            styles.topMessage
          )}
        >
          <div className={styles.welcome}>
            グローバル人財採用なら
            <br />
            Connect Job
          </div>
          <div className={styles.slogan}>
            高度外国人、DX、多様性あふれる組織創りが必要不可欠。
            <br />
            貴社のグローバル人財採用ニーズにお応えし、
            <br />
            人財不足をConnect Jobが必ず解決します！
          </div>
          <div
            className={classNames(
              styles.getStartBox,
              "text-md-left",
              "text-lg-left",
              "text-sm-center"
            )}
          >
            <Link href="/for-employers/inquiry-form">
              <button
                type="button"
                className={classNames("px-3 py-2", styles.btnGetStart)}
              >
                <span>お問い合わせ・資料ダウンロード</span>
              </button>
            </Link>
          </div>
        </div>
        <div
          className={classNames(
            "col-md-6",
            "col-lg-6",
            "col-12",
            styles.imageBox
          )}
        >
          <img
            alt="top-image"
            className={classNames(styles.image)}
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/top-foremployers-image.png`}
          />
        </div>
      </div>
    </>
  );
};

export default TopMessageForEmployers;
