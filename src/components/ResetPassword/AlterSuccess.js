import React from "react";
import classnames from "classnames";
import Link from "next/link";

import styles from "./ResetPassword.module.scss";

function AlterSuccess(props) {
  const { toTop, toSetting } = props;

  return (
    <div className={styles.formContent}>
      <div className={styles.titleAlterSuccess}>
        {"Your Password is reset."}
      </div>
      <div className={styles.boxConfirm}>
        {toSetting && (
          <Link href="/setting">
            <button className={classnames("btn btn-link", styles.btnConfirm)}>
              {"Back to Setting"}
            </button>
          </Link>
        )}
        {toTop && (
          <Link href="/">
            <button className={classnames("btn btn-link", styles.btnConfirm)}>
              {"Back to Top"}
            </button>
          </Link>
        )}
      </div>
    </div>
  );
}

export default AlterSuccess;
