import { Auth } from "aws-amplify";
import classnames from "classnames";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import React, { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { IoMdArrowDropdown } from "react-icons/io";
import ModalAlterConfirmEmail from "~/components/ModalAlterConfirmEmail";
import ModalForgotPassword from "~/components/ModalForgotPassword";
import ModalSignIn from "~/components/ModalSignIn";
import ModalSignUp from "~/components/ModalSignUp";
import HomeContext from "~/context/Header";
import UserContext from "~/context/UserContext";
import { service, needHelp } from "../Header";
import LanguageTranslation from "../LanguageTranslation";
import UserProfile from "../UserProfile";
import styles from "./MobileNav.module.scss";

function MobileNav({ ProfileType }) {
  const { signedIn, checkUser, clearCandidateData } = useContext(UserContext);
  const [click, setClick] = useState(false);
  const [show, setShow] = useState(""); // Tracks which submenu is open
  const [activeSubmenu, setActiveSubmenu] = useState(""); // Tracks which specific submenu (junior, midcareer, etc.) is open
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [visibleModalSignIn, setVisibleModalSignIn] = useState(false);
  const [visibleModalSignUp, setVisibleModalSignUp] = useState(false);
  const [visibleModalFPW, setVisibleModalFPW] = useState(false);
  const [visibleModalResend, setVisibleModalResend] = useState(false);

  const handleClick = (item) => {
    setClick(false); // Close menu
    router.push(item.link); // Navigate to item
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    setClick(false);
    setVisibleModalSignIn(true);
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    setClick(false);
    setVisibleModalSignUp(true);
  };

  const handleLogout = async () => {
    clearCandidateData();
    await Auth.signOut();
    await checkUser();
  };

  const homeContextValue = {
    visibleModalSignIn,
    setVisibleModalSignIn,
    visibleModalFPW,
    setVisibleModalFPW,
    visibleModalSignUp,
    setVisibleModalSignUp,
    visibleModalResend,
    setVisibleModalResend,
  };
  // Hide header logo for METI-related jobs
  const HeaderLogo = () => {
    const id = searchParams.get("id");
    const fairEventId = searchParams.get("fairEventId");
    const parsedId = parseInt(id);
    const parsedFairEventId = parseInt(fairEventId);

    const hideLogoIds = new Set([
      4625, 4631, 4692, 6192, 6228, 6193, 6229, 6201, 6230, 6231, 6202, 6203,
      6233,
    ]);

    if (hideLogoIds.has(parsedId) || hideLogoIds.has(parsedFairEventId)) {
      return null;
    }

    return (
      <img
        src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/logo.png`}
        alt=""
      />
    );
  };
  return (
    <HomeContext.Provider value={homeContextValue}>
      <div className={classnames(styles.header)}>
        <div
          className={classnames(
            styles.header_top,
            visibleModalSignIn || visibleModalSignUp ? styles.layoff : "",
            "container-padding"
          )}
        >
          <div
            className=""
            style={{ display: "flex", justifyContent: "space-between" }}
          >
            <div
              onClick={() => window.open("https://job.connectiu.com/")}
              className={classnames(styles.header_logo)}
            >
              {HeaderLogo()}
            </div>

            <div style={{ display: "flex", marginTop: "10px" }}>
              <LanguageTranslation
                ProfileType={ProfileType}
                signedIn={signedIn}
              />
              {signedIn && (
                <UserProfile
                  ProfileType={ProfileType}
                  handleLogout={() => handleLogout()}
                />
              )}
            </div>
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
        {/* Job Openings */}
        <span
          onClick={() => {
            router.push(`/?scrollTo=latest_jobs`);
            setClick(false);
          }}
        >
          {/* {t("job_openings")} */}
          Latest Jobs
        </span>
        <hr style={{ margin: "15px -35px" }} />
        {/* Featured Events */}
        <span
          onClick={() => {
            router.push(`/?scrollTo=featured_events`);
            setClick(false);
          }}
        >
          {/* {t("featured_events")} */}
          Featured Events
        </span>
        <hr style={{ margin: "15px -35px" }} />
        {/* Service Menu */}
        <span
          onClick={() => {
            setShow(show === "service" ? "" : "service");
          }}
        >
          {t("service")} <IoMdArrowDropdown />
        </span>
        <div
          className={classnames(styles.titleItems)}
          style={{ display: show === "service" ? "block" : "none" }}
        >
          {service.map((section, index) => (
            <React.Fragment key={index}>
              {section.submenu && (
                <div>
                  <hr style={{ margin: "15px -35px" }} />
                  <span
                    style={{ fontSize: "1rem !important" }}
                    onClick={() => {
                      setActiveSubmenu(
                        activeSubmenu === section.title ? "" : section.title
                      );
                    }}
                  >
                    {t(section.title)} <IoMdArrowDropdown />
                  </span>
                  <div
                    className={classnames(styles.dropItems)}
                    style={{
                      display:
                        activeSubmenu === section.title ? "block" : "none",
                    }}
                  >
                    {section.submenu.map((item, i) => (
                      <React.Fragment key={i}>
                        <hr style={{ margin: "15px -35px" }} />
                        {item.link ? (
                          <Link
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span
                              onClick={(e) => {
                                if (item.link.startsWith("http")) {
                                  e.preventDefault();
                                  window.open(item.link, "_blank");
                                } else {
                                  handleClick(item);
                                }
                              }}
                            >
                              {t(item.title)}
                            </span>
                          </Link>
                        ) : (
                          <span>{t(item.title)}</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
        <hr style={{ margin: "15px -35px" }} />{" "}
        {/* Add HR after Service Menu */}
        {/* Need Help */}
        <span
          onClick={() => {
            show !== "need_help" ? setShow("need_help") : setShow("");
          }}
        >
          {t("need_help")} <IoMdArrowDropdown />
        </span>
        <div
          className={classnames(styles.dropItems)}
          style={{ display: show === "need_help" ? "block" : "none" }}
        >
          {needHelp.map((item, i) => (
            <React.Fragment key={i}>
              <hr style={{ margin: "15px -35px" }} />
              <span
                onClick={() => {
                  router.push(item.link);
                  setClick(false);
                }}
              >
                {t(item.title)}
              </span>
            </React.Fragment>
          ))}
        </div>
        <hr style={{ margin: "15px -35px" }} />{" "}
        {/* Add HR after Service Menu */}
        {/* For Employers */}
        {!signedIn && (
          <div className={classnames(styles.employers)}>
            <a
              style={{ textDecoration: "none" }}
              href={process.env.NEXT_PUBLIC_EMPLOYERS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{t("for_employers")}</span>
            </a>
            <hr style={{ margin: "15px -20px" }} />
          </div>
        )}
        {/* Auth Buttons */}
        {!signedIn && (
          <div className={classnames(styles.auth)}>
            <div onClick={handleSignIn}>
              <span className={classnames(styles.btnLogin)}>{t("signin")}</span>
            </div>
            <div>
              <span
                className={classnames(styles.btnSignUp, styles.effectUnderline)}
                onClick={handleSignUp}
              >
                {t("signup")} <span styles={styles.free}>({t("free")})</span>
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {!signedIn && (
        <>
          <ModalSignIn />
          <ModalForgotPassword />
          <ModalSignUp />
          <ModalAlterConfirmEmail />
        </>
      )}
    </HomeContext.Provider>
  );
}

export default MobileNav;
