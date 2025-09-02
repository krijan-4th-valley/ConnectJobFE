import React, { useState } from "react";
import styles from "./header.module.scss";
import classnames from "classnames";

const Header = () => {
  const [click, setClick] = useState(false);
  return (
    <>
      <div className={classnames(styles.header)}>
        <div className={classnames(styles.header_top)}>
          <div
            onClick={() => window.open("https://job.connectiu.com/")}
            className={classnames(styles.header_logo)}
          >
            <img
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/logo.png`}
              alt=""
            />
          </div>
          <div
            className={classnames(styles.header_text)}
            onClick={() =>
              window.open(
                "https://job.connectiu.com/job-event/international_student_studying_in_japan"
              )
            }
          >
            <h4>Connect Job Japan</h4>
          </div>
          <div className={classnames(styles.hamburger_menu_container)}>
            <div
              className={
                click
                  ? classnames(styles.hamburger_menu, styles.cross)
                  : classnames(styles.hamburger_menu)
              }
              onClick={() => setClick(!click)}
            >
              <div></div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={
          click
            ? classnames(styles.mobile_menu, styles.show)
            : classnames(styles.mobile_menu)
        }
      >
        <p
          className={classnames(styles.mobile_text)}
          onClick={() => setClick(!click)}
        >
          ホーム
        </p>
      </div>
    </>
  );
};

export default Header;
