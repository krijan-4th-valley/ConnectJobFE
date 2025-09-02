import React from "react";
import styles from "./styles.module.scss";
import classNames from "classnames";
import Link from "next/link";

const LastMessageForEmployers = () => {
  return (
    <>
      <div className={classNames(styles.lastMessage)}>
        <div className={classNames("text-center")}>
          <div className={styles.title}>
            貴社のニーズに合わせ、柔軟にサービスをご提案致します。
            <br />
            まずはお気軽にお問い合わせください。
          </div>
        </div>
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
      </div>
    </>
  );
};

export default LastMessageForEmployers;
