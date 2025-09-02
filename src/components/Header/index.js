import { Auth } from "aws-amplify";
import classnames from "classnames";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import queryString from "query-string";
import * as R from "ramda";
import { useContext, useEffect, useRef, useState } from "react";
import Navbar from "react-bootstrap/Navbar";
import { useTranslation } from "react-i18next";
import ModalAlterConfirmEmail from "~/components/ModalAlterConfirmEmail";
import ModalForgotPassword from "~/components/ModalForgotPassword";
import ModalSignIn from "~/components/ModalSignIn";
import ModalSignUp from "~/components/ModalSignUp";
import HomeContext from "~/context/Header";
import UserContext from "~/context/UserContext";
import Dropdown from "../DropDown";
import LanguageTranslation from "../LanguageTranslation";
import UserProfile from "../UserProfile";
import styles from "./styles.module.scss";

export const midCareer = [
  { title: "mid_career", link: "/job-event/mid-career" },
  { title: "mid_career_highclass", link: "/job-event/mid-career-high-class" },
];
export const other = [
  { title: "Connect Job Nepal", link: "https://nepal.connectiu.com/" },
  {
    title: "Connect Job South Asia",
    link: "https://www.southasia.connectiu.com/",
  },
];
export const junior = [
  {
    title: "foreign_abroad",
    link: "/job-event/students_worldwide",
  },
  {
    title: "foreign_japan",
    link: "/job-event/international_student_studying_in_japan",
  },
  { title: "students", link: "/job-event/japanese_speakers" },
];
export const service = [
  {
    title: "junior",
    link: null,
    submenu: junior,
  },
  {
    title: "mid_career",
    link: null,
    submenu: midCareer,
  },
  {
    title: "Others",
    link: null,
    submenu: other,
  },
];
export const needHelp = [
  { title: "faqs", link: "/?scrollTo=faq" },
  {
    title: "inquiry",
    link: "https://support.connectiu.com/hc/en-us/requests/new",
  },
];

const Header = (props) => {
  const { signedIn, checkUser, clearCandidateData } = useContext(UserContext);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryStringFromParams = searchParams.toString();
  const queryParse = queryString.parse(queryStringFromParams);
  const { t } = useTranslation();

  const { headerType } = props;
  const [visibleModalSignIn, setVisibleModalSignIn] = useState(false);
  const [visibleModalSignUp, setVisibleModalSignUp] = useState(false);
  const [visibleModalFPW, setVisibleModalFPW] = useState(false);
  const [visibleModalResend, setVisibleModalResend] = useState(false);
  const [click, setClick] = useState(true);
  const [scrollEffect, setScrollEffect] = useState(false);
  // const [scrollPercentage, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const navElement = document.querySelector(".parentNav");

      if (navElement) {
        const navHeight = navElement.getBoundingClientRect().height;
        const scrollHeight = window.pageYOffset;

        if (scrollHeight > navHeight) {
          setScrollEffect(true);
          setClick(false);
        } else {
          setScrollEffect(false);
          setClick(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup the event listener when the component unmounts
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const useScrollPercentage = () => {
    const scrollPercentRef = useRef(0);

    const calculateScrollPercentage = () => {
      const supportPageOffset = window.pageXOffset !== undefined;
      const isCSS1Compat = (document.compatMode || "") === "CSS1Compat";
      const scroll = {
        x: supportPageOffset
          ? window.pageXOffset
          : isCSS1Compat
            ? document.documentElement.scrollLeft
            : document.body.scrollLeft,
        y: supportPageOffset
          ? window.pageYOffset
          : isCSS1Compat
            ? document.documentElement.scrollTop
            : document.body.scrollTop,
      };

      scrollPercentRef.current = Math.round(
        (scroll.y /
          (document.documentElement.offsetHeight - window.innerHeight)) *
          100
      );
    };

    useEffect(() => {
      const debounceScroll = debounce(calculateScrollPercentage, 300); // Adjust the debounce delay as needed

      window.addEventListener("scroll", debounceScroll);

      return () => {
        window.removeEventListener("scroll", debounceScroll);
      };
    }, []);

    return scrollPercentRef.current;
  };

  // Custom debounce function
  function debounce(func, wait) {
    let timeout;
    return function () {
      const context = this;
      const args = arguments;
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        func.apply(context, args);
      }, wait);
    };
  }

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
        className={styles.logoHeader}
        src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}${
          headerType === "overlay" ? "/logo_overlay.svg" : "/logo.svg"
        }`}
        alt="logo"
      />
    );
  };

  useEffect(() => {
    if (!R.isEmpty(queryParse?.showModal)) {
      switch (queryParse?.showModal) {
        case "signIn":
          setVisibleModalSignIn(true);
          setVisibleModalSignUp(false);

          break;
        case "signUp":
          setVisibleModalSignUp(true);
          setVisibleModalSignIn(false);

          break;
        default:
          break;
      }
    }
  }, [JSON.stringify(queryParse)]);

  const handleSignIn = (e) => {
    e.preventDefault();
    setVisibleModalSignIn(true);
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    setVisibleModalSignUp(true);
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

  const handleLogout = async () => {
    clearCandidateData();
    await Auth.signOut();
    await checkUser();
  };
  const scrollPercentage = useScrollPercentage();
  return (
    <HomeContext.Provider value={homeContextValue}>
      <div className={classnames(styles.navProp, "parentNav")}>
        <Navbar
          bg="bg-white"
          expand="sm"
          as={"div"}
          className={classnames(
            styles.topNav,
            "container-padding d-flex justify-content-between",
            headerType === "overlay" ? styles.overlay : {}
          )}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              className={classnames(
                styles.hamburger_menu_container,
                scrollEffect ? styles.hamBurgerOn : ""
              )}
            >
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
            <Link href="/" className="mr-0">
              <Navbar.Brand as="div" className="mr-0">
                {HeaderLogo()}
              </Navbar.Brand>
            </Link>
          </div>
          {signedIn && (
            <div style={{ display: "flex" }}>
              <LanguageTranslation signedIn={true} />
              <UserProfile handleLogout={() => handleLogout()} />
            </div>
          )}
          {!signedIn && (
            <div className="d-flex flex-row justify-content-end align-items-center align-self-center">
              <div>
                {" "}
                <a
                  style={{ textDecoration: "none" }}
                  href={process.env.NEXT_PUBLIC_VISA_ASSISTANT}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span
                    className={classnames(
                      styles.btnForEmployersMobile,
                      styles.effectUnderline
                    )}
                  >
                    AI VISA Assistant
                  </span>
                </a>
              </div>
              <div>
                {" "}
                <a
                  style={{ textDecoration: "none" }}
                  href={process.env.NEXT_PUBLIC_EMPLOYERS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span
                    className={classnames(
                      styles.btnForEmployersMobile,
                      styles.effectUnderline
                    )}
                  >
                    {t("for_employers")}
                  </span>
                </a>
              </div>
              <LanguageTranslation signedIn={true} />
              <div onClick={handleSignIn}>
                <span className={classnames(styles.btnSecondary)}>
                  {t("signin")}
                </span>
              </div>
              <div>
                <span
                  className={classnames(styles.btnMain)}
                  onClick={handleSignUp}
                >
                  {t("signup")} <span styles={styles.free}>({t("free")})</span>
                </span>
              </div>
            </div>
          )}
        </Navbar>

        <div
          className={classnames(
            styles.secondNav,
            click ? styles.showOn : styles.showOff
          )}
        >
          <span
            onClick={() => {
              router.push(`/?scrollTo=latest_jobs`);
            }}
            className={classnames(styles.btnSignUp, styles.effectUnderline)}
          >
            {" "}
            Latest Jobs
          </span>
          <span
            onClick={() => {
              router.push(`/?scrollTo=featured_events`);
            }}
            className={classnames(styles.btnSignUp, styles.effectUnderline)}
          >
            {" "}
            Featured Events
          </span>
          <Dropdown title="service" list={service} image="jobHunt.gif" />
          <Dropdown
            title="need_help"
            list={needHelp}
            image="FAQs.gif"
            customStyle={{
              width: "11rem",
              paddingTop: "0.8rem",
              paddingBottom: "0.8rem",
            }}
          />
        </div>
        <div className={classnames(styles.backLine)}>
          <div
            className={classnames(styles.loaderLine)}
            style={{ width: `${scrollPercentage}%` }}
          ></div>
        </div>
      </div>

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
};

export default Header;
