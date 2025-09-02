import React from "react";
import classNames from "classnames";
import styles from "./styles.module.scss";
import Link from "next/link";

const BlogsInquiryButton = () => {
  return (
    <div className={classNames("text-center mb-5")}>
      <Link href="/for-employers/inquiry-form">
        <button
          type="button"
          className={classNames("btn btn-primary", styles.btnInquiry)}
        >
          お問い合わせ・資料ダウンロードはこちら{" "}
          <span className={classNames(styles.arrow)}></span>
        </button>
      </Link>
    </div>
  );
};

export default BlogsInquiryButton;
