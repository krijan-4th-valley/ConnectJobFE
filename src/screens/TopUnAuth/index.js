import classNames from "classnames";
import Head from "next/head";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import queryString from "query-string";
import * as R from "ramda";
import { useContext, useEffect, useRef, useState } from "react";
import ConnectJobFeature from "~/components/ConnectJobFeature";
import Faq from "~/components/Faq/Faq";
import FeaturedJobs from "~/components/FeaturedJobs";
// import Insurance from "~/components/Insurance";
import MidCareerJobEvent from "~/components/MidCareerJobEvent";
import NewGraduatesJobEvent from "~/components/NewGraduatesJobEvent";
import NowFeature from "~/components/NowFeature";
import OtherJobEvent from "~/components/OtherJobEvent";
import ScrollToSpecificId from "~/components/ScrollToSpecificId";
import TopHeader from "~/components/TopHeader";
import UserContext from "~/context/UserContext";
// import withAuth from "~/utils/withAuth";
import withLayout from "~/utils/withLayout";
import styles from "./TopUnAuth.module.scss";
import VisaAnalyticsChat from "~/components/VisaAnalyticsChat";

const TopUnAuth = () => {
  const myRef = useRef(null);
  const executeScroll = () => {
    myRef.current.scrollIntoView({});
  };
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [scroll, setScroll] = useState("");

  // Create a query string from searchParams for compatibility
  const queryStringFromParams = searchParams.toString();
  const fullPath =
    pathname + (queryStringFromParams ? `?${queryStringFromParams}` : "");
  const queryParse = queryString.parse(queryStringFromParams);

  // Temporarily disable UserContext usage to avoid withAuth issues
  // const { checkStatus } = useContext(UserContext);

  // Check Onboarding Status - temporarily disabled
  // useEffect(() => {
  //   checkStatus();
  // }, []);

  useEffect(() => {
    if (!R.isEmpty(queryParse?.scrollTo)) {
      setScroll(queryParse?.scrollTo);
      // Call executeScroll to scroll to the specific element
      executeScroll();
    }
  }, [queryParse?.scrollTo]);

  useEffect(() => {
    if (scroll) {
      // Wrap the scroll operation in a setTimeout to ensure it runs after the component updates
      const timeoutId = setTimeout(() => {
        var access = document.getElementById(scroll);
        if (access) {
          access.scrollIntoView({ behavior: "smooth" });
        }
      }, 0);

      // Return a cleanup function to clear the timeout when the component unmounts or when scroll changes
      return () => {
        clearTimeout(timeoutId);
      };
    }
  }, [scroll]);

  return (
    <>
      <Head>
        {/* --------title------------- */}
        <title>Connect Job</title>
        <meta
          name="description"
          content="We are supporting job seekers from all over the world to get a job in Japan. Free consultation and multi-language support are provided."
          key="landingPageDescription"
        />
        {/* facebook */}
        <meta property="og:title" content="Connect Job" />
        <meta
          property="og:description"
          content="We are supporting job seekers from all over the world to get a job in Japan. Free consultation and multi-language support are provided."
        />

        <meta name="twitter:title" content="Connect Job" />
        <meta
          name="twitter:description"
          content="We are supporting job seekers from all over the world to get a job in Japan. Free consultation and multi-language support are provided."
        />

        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
                window.hfAccountId = "1b2b5c1a-ed5b-446c-ab58-a44be92aced7";
                window.hfDomain = "https://api.herefish.com";          
                (function() {
                  var hf = document.createElement('script'); hf.type = 'text/javascript'; hf.async = true;
                  hf.src = window.hfDomain + '/scripts/hf.js';
                  var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(hf, s);
                  })();`,
          }}
        />
      </Head>

      <div className={styles.container}>
        <TopHeader headerType="default" />
        {/* <ConnectJobFeature /> */}
        {/* <NowFeature /> */}
        {/* <FeaturedJobs /> */}
        {/* <NewGraduatesJobEvent /> */}
        {/* <MidCareerJobEvent /> */}
        {/* <OtherJobEvent /> */}
        <div ref={myRef}>
          <Faq />
        </div>
        {/* <ScrollToSpecificId /> */}
        {/* <VisaAnalyticsChat /> */}
      </div>
    </>
  );
};

// Temporarily remove withAuth wrapper to fix router issues
// export default withAuth(withLayout(TopUnAuth));
export default withLayout(TopUnAuth);
