import React, { useEffect } from "react";
import classNames from "classnames";
import styles from "./ForEmployers.module.scss";
import withLayout from "~/utils/withLayout";
import withAuth from "~/utils/withAuth";
import Head from "next/head";
import TopMessageForEmployers from "~/components/TopMessageForEmployers";
import GlobalRecruitingForEmployers from "~/components/GlobalRecruitingForEmployers";
import CharsOfConnectForEmployers from "~/components/CharsOfConnectForEmployers";
import ServiceFlowForEmployers from "~/components/ServiceFlowForEmployers";
import UsefulInfoForEmployers from "~/components/UsefulInfoForEmployers";
import LastMessageForEmployers from "~/components/LastMessageForEmployers";
import HeaderForEmployers from "~/components/HeaderForEmployers";
import FooterForEmployers from "~/components/FooterForEmployers";

function ForEmployers() {
  // Redirect the user to jobbiz pages
  useEffect(() => {
    const desiredRoute = `/for-employers`;
    if (window.location.pathname === desiredRoute) {
      // Redirect to the desired URL
      window.location.href = "https://www.jobbiz.connectiu.com";
    }
  }, []);
  return (
    <>
      <div>
        <Head>
          <title>{"採用企業様向けページ For Employers"}</title>
        </Head>

        <div className={classNames("container-padding", styles.container)}>
          <HeaderForEmployers headerType={"normal"} />
          <TopMessageForEmployers />
          <GlobalRecruitingForEmployers />
          <CharsOfConnectForEmployers />
          <ServiceFlowForEmployers />
          <UsefulInfoForEmployers />
          <LastMessageForEmployers />
        </div>
        <FooterForEmployers />
      </div>
    </>
  );
}

export default withAuth(
  withLayout(ForEmployers, "no_header", "no_footer"),
  false
);
