import React from "react";
import Link from "next/link";
import classnames from "classnames";

import styles from "./ConfirmEmail.module.scss";
import { useRouter } from "next/navigation";

function AlertConfirmSuccess() {
  const router = useRouter();
  const { ref } = router.query;

  const goToSignin = () => {
    if (ref) {
      router.push({
        pathname: "/sign-in",
        query: {
          ref: router.query.ref,
        },
      });
    } else {
      router.push("/sign-in");
    }
  };

  return (
    <>
      <div className="text-center">
        <div className={styles.titlePage}>{"You are verified."}</div>
        <div className={styles.textContent}>
          {"You can find a job and apply for it from this link."}
        </div>
      </div>
      <div className="text-center">
        <button
          onClick={goToSignin}
          className={classnames("btn", styles.btnNext)}
        >
          {"Jump to Sign In"}
        </button>
      </div>
    </>
  );
}

export default AlertConfirmSuccess;
