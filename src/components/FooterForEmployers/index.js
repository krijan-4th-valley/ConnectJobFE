import React from "react";
import styles from "./styles.module.scss";
import classNames from "classnames";
import { ImPhone } from "react-icons/im";
import { FaEnvelope } from "react-icons/fa";

const FooterForEmployers = () => {
  return (
    <div className={classNames(styles.footerWrapper)}>
      <div>
        <img
          src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/logo_overlay.svg`}
          alt="connect job logo"
          className="mb-2"
        />
      </div>

      <div className={classNames(styles.phone)}>
        <ImPhone />
        <p> 050-1745-6740 </p>
      </div>

      {/* <div className={classNames(styles.email)}>
        <FaEnvelope />
        <p> cj.sales@4th-valley.com </p>
      </div> */}

      <div className={classNames(styles.info)}>
        <a href="https://www.4th-valley.com/">運営会社</a>
        <a href="https://www.4th-valley.com/privacypolicy/">
          {" "}
          プライバシーポリシー{" "}
        </a>
        <a href="/term-of-use/ja">利用規約</a>
      </div>

      <div className={classNames(styles.divider)}></div>

      <p className={classNames(styles.copyright)}>
        Copyright © 2021 Fourth Valley Concierge Corporation All Rights
        Reserved.
      </p>
    </div>
  );
};

export default FooterForEmployers;
