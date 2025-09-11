"use client";
import React, { useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import classnames from "classnames";

import styles from "./SignUpSuccess.module.scss";
import withLayout from "~/utils/withLayout";
import withAuth from "~/utils/withAuth";
import { useRouter } from "next/navigation";

function Page() {
  const router = useRouter();
  // const { ref } = router.query;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const goToConfirmEmail = () => {
    router.push("/confirm-email");

    // if (ref) {
    //   router.push({
    //     pathname: "/confirm-email",
    //     query: {
    //       // ref: router.query.ref,
    //     },
    //   });
    // } else {
    //   router.push("/confirm-email");
    // }
  };

  return (
    <>
      <Head>
        <title>{"Sign Up Success"}</title>
      </Head>
      <div className="container-padding">
        <div className="text-center my-5">
          <Link href="/">
            <img
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/logo.svg`}
              alt="logo"
              className={styles.bannerLogo}
            />
          </Link>
        </div>
        <div className="text-center">
          <div className={classnames(styles.titlePage, "text-primary")}>
            {"Thank you very much! "}
          </div>
          <div className={styles.textContent}>
            {"Your temporary registration is completed."}
            <br />
            {"We sent the information to the email address you registered, "}
            <br />
            {"so please complete the registration from there!"}
          </div>
          <div className="text-center">
            <button
              onClick={goToConfirmEmail}
              className={classnames("btn", styles.btnNext)}
            >
              {"Jump to Confirm Email"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default withAuth(withLayout(Page, "no_header"), false);
