import React from "react";
import styles from "./PrivacyPolicy.module.scss";
import withLayout from "~/utils/withLayout";
import withAuth from "~/utils/withAuth";

const PrivacyPolicy = (props) => {
  const { title } = props;
  return (
    <div className="container-padding my-5">
      <div className={styles.section}>
        <h1>Privacy Policy</h1>
        <div className="box-content">
          <p className="text-normal">
            Fourth Valley Concierge Corporation (hereinafter FVC) provides
            recruitment services for Top Global Talents, Global and domestic
            research, Translations/Interpretation services, and marketing
            support for Tourists to Japan.
          </p>
          <p className="text-normal">
            FVC will establish a Privacy Policy in order to set a procedure for
            all our employees to appropriately handle personal information
            utilized for all our business, and will strictly adhere to this
            policy.
          </p>
          <p className="text-normal">
            1. FVC shall establish and appropriately operate a personal
            information management system based on the “Personal Information
            Protection Management System Requirements” (JISQ15001) to strictly
            adhere to the regulations stated by law and the country.
          </p>
          <p className="text-normal">
            2. FVC shall appropriately gather, utilize and provide personal
            information in consideration of the scope of its business and
            contents. This shall include the handling of personal information
            within the limits required to achieve the goals of its business and
            taking necessary measures required to achieve its goals.
          </p>
          <p className="text-normal">
            3. When entrusting all or partial handling of personal information,
            FVC shall appropriately supervise the entrusted for safe management
            of the information.
          </p>
          <p className="text-normal">
            4. FVC shall not provide the personal information to any third party
            unless agreed by the registrants/users or stated by laws.
          </p>
          <p className="text-normal">
            5. FVC shall take measures to prevent or improve divulging, loss, or
            damage of information.
          </p>
          <p className="text-normal">
            6. Registered personal information will be administrated by FVC, and
            will take all possible measures to manage the information. Requests
            for disclosure of personal information (communicating the purpose of
            use, disclosure, correction, addition, deletion of information,
            cancelation of service) shall be accepted. Please contact the below
            【Complaints regards personal information and Consultation Desk】for
            procedures for disclosure.
          </p>
          <p className="text-normal">
            7. FVC shall continuously work on improvement of the personal
            information management system.
            <br />
            thus may make changes to this policy from time to time. The changes
            to this policy will be posted here so be sure to check back
            periodically.
          </p>
        </div>
      </div>
      <div className={styles.section}>
        <div className="box-content">
          <p className="text-normal text-right">
            【Complaints regards personal information and Consultation Desk】
            <br />
            Fourth Valley Concierge Corporation
            <br />
            General Affairs department, General Affairs section
            <br />
            TEL: 050-1745-6740
            <br />
            E-mail: privacy@4th-valley.com
            <br />
            Official hours: 10:00-16:00 JST
            <br /> <br />
            Enacted: June 1st, 2011
            <br />
            Revised: June 1st, 2011
            <br />
            Fourth Valley Concierge Corporation
          </p>
        </div>
      </div>
    </div>
  );
};

const headerType = "normal";
export default withAuth(withLayout(PrivacyPolicy, headerType), false);
