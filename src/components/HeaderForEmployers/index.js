import classnames from "classnames";
import Navbar from "react-bootstrap/Navbar";

import styles from "./styles.module.scss";

const HeaderForEmployers = (props) => {
  const { headerType } = props;

  return (
    <Navbar
      bg="bg-white"
      expand="sm"
      as={"div"}
      className={classnames(
        "container-padding d-flex justify-content-between",
        styles.navbar
        // headerType === "overlay" ? styles.overlay : {}
      )}
    >
      <a
        style={{ textDecoration: "none" }}
        href={process.env.NEXT_PUBLIC_EMPLOYERS_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Navbar.Brand href="/" className="mr-0">
          <img
            className={styles.logoHeader}
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}${
              headerType === "overlay" ? "/logo_overlay.svg" : "/logo.svg"
            }`}
            alt="logo"
          />
        </Navbar.Brand>
      </a>
      <div className="d-flex flex-row justify-content-end">
        <div className={classnames(styles.contactWrapper)}>
          <div className={classnames(styles.phoneNum)}>{"050-1745-6740"}</div>
          <div className={classnames(styles.businessHrs)}>
            {"営業時間：9:00 〜 17:00"}
          </div>
        </div>
      </div>
    </Navbar>
  );
};

export default HeaderForEmployers;
