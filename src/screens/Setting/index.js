import classnames from "classnames";
import Head from "next/head";
import Link from "next/link";
import { useContext, useEffect } from "react";
import UserContext from "~/context/UserContext";
import withAuth from "~/utils/withAuth";
import withLayout from "~/utils/withLayout";
import styles from "./Setting.module.scss";

function Page() {
  const { checkStatus } = useContext(UserContext);
  // Check Onboarding Status
  useEffect(() => {
    checkStatus();
  }, []);

  return (
    <>
      <Head>
        <title>{"Setting"}</title>
      </Head>
      <div className="container-padding">
        <div className={styles.title}>{"Setting"}</div>
        <div className={styles.pageContent}>
          <div className={styles.titleGroup}>{"Reset Password"}</div>
          <div className="text-center">
            <Link href="/change-password-current">
              <button
                type="button"
                className={classnames("btn", "btn-lg", styles.btnResetPassword)}
              >
                {"Reset Password"}
              </button>
            </Link>
          </div>
          <div className={styles.titleDelete}>{"Delete Account"}</div>
          <div className="text-center">
            <a
              href="https://support.connectiu.com/hc/en-us/requests/new?_ga=2.96933151.1670242376.1624252767-99480436.1607050251"
              target="_blank"
              className={classnames(
                "d-flex justify-content-center align-items-center",
                styles.btnDelete
              )}
            >
              {"Yes, I would like to delete my account."}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default withAuth(withLayout(Page), true);
