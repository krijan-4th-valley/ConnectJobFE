import classNames from "classnames";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import styles from "./Footer.module.scss";

const Footer = (props) => {
  const { t } = useTranslation();

  // Define arrays for repeated content
  const connectPartners = [
    "China: Dalian Haifu Overseas Employment Service Co., Ltd.",
    "Taiwan: JPTIP CO., LTD.",
    "Indonesia: PT. PRIMA DUTA SEJATI",
    "Korea: Foryouth Co.,LTD",
    "Philippines: Transnational Diversified Group",
    "Myanmar: Polestar Services Co.Ltd",
    t("world_wide"),
  ];

  const juniorList = [
    {
      text: t("junior"),
      links: [
        { text: t("foreign_abroad"), href: "/job-event/students_worldwide" },
        {
          text: t("foreign_japan"),
          href: "/job-event/international_student_studying_in_japan",
        },
        { text: t("students"), href: "/job-event/japanese_speakers" },
      ],
    },
    {
      text: t("mid_career"),
      links: [
        { text: t("mid_career"), href: "/job-event/mid-career" },
        {
          text: t("mid_career_highclass"),
          href: "/job-event/mid-career-high-class",
        },
      ],
    },
  ];

  const mediaLinks = [
    { text: "Connect Times", href: "https://media.connectiu.com/" },
    { text: "海外大留学生.com", href: "https://www.kaigaidai.com/" },
  ];

  const otherServices = [
    {
      href: "https://nihongo.connectiu.com",
      alt: "nihongo",
      src: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/footer/logo/leo.svg`,
    },
    // {
    //   href: "https://workers.connectiu.com/candidate_top",
    //   alt: "connect-worker",
    //   src: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/footer/logo/swan.svg`,
    // },
    // {
    //   href: "https://studyabroad.connectiu.com",
    //   alt: "study-abroad",
    //   src: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/footer/logo/voyager.svg`,
    // },
    {
      href: "https://www.southasia.connectiu.com/",
      alt: "connect-job-Nepal",
      src: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/footer/logo/connectjobsouthasia.svg`,
    },
    {
      href: "https://fva.connectiu.com/",
      alt: "connect-job-Nepal",
      src: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/footer/logo/connectjobnepal.svg`,
    },
    
  ];

  const helpLinks = [
    {
      text: "Inquiry",
      href: "https://support.connectiu.com/hc/en-us/requests/new",
    },
    {
      text: "FAQ",
      href: "/?scrollTo=faq",
    },
  ];

  return (
    <div className={classNames(styles.footer)}>
      <div
        className="container-padding d-block justify-content-between"
        style={{ paddingTop: "70px", paddingBottom: "32px" }}
      >
        <div className={classNames(styles.footertop)}>
          {/* ---------------------Connect Partners---------------------- */}
          <div className={classNames(styles.connectPartners)}>
            <h4>{t("connect_partners")}</h4>
            {connectPartners.map((partner, index) => (
              <p key={index}>{partner}</p>
            ))}
          </div>
          {/* ----------------------Work in Japan------------------------ */}
          <div className={classNames(styles.connectPartners)}>
            <h4>Work in Japan</h4>
            {juniorList.map((category, index) => (
              <div key={index} className={classNames(styles.juniorList)}>
                {category.text}
                <>
                  {category.links.map((link, subIndex) => (
                    <li key={subIndex}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
                </>
              </div>
            ))}
          </div>
          {/* -----------------------Media------------------------------- */}
          <div className={classNames(styles.connectPartners)}>
            <h4>Media</h4>
            {mediaLinks.map((media, index) => (
              <div key={index} className={styles.media}>
                <a href={media.href} target="_blank" rel="noopener noreferrer">
                  {media.text}
                </a>
              </div>
            ))}
          </div>

          {/* -----------------------Other Services--------------------- */}
          <div className={classNames(styles.connectPartners)}>
            <h4>{t("other_services")}</h4>
            {otherServices.map((service, index) => (
              <div key={index}>
                <a
                  href={service.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    className={styles.logo}
                    alt={service.alt}
                    src={service.src}
                  />
                </a>
              </div>
            ))}
          </div>
          {/* ----------------------Help------------------------ */}
          <div className={classNames(styles.connectPartners)}>
            <h4>Help</h4>
            {helpLinks.map((link, index) => (
              <div key={index} className={styles.help}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.text}
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className={classNames(styles.footerextra)}>
          {/* -----------------------Copyright--------------------- */}
          <div>
            <p className={classNames(styles.copyRight)}>
              Copyright © 2021 - 2025 Fourth Valley Concierge Corporation
            </p>
          </div>
          {/* ---------------------SNS-------------------------- */}
          <div className={classNames(styles.social)}>
            <a href="https://www.instagram.com/connect.job/" target="_blank">
              <img
                alt="instagram"
                src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/social/instagram.svg`}
                className={styles.linkCursor}
              />
            </a>
            <a
              href="https://www.linkedin.com/showcase/job-connectiu/"
              target="_blank"
            >
              <img
                alt="linkedin"
                src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/social/linkedin.svg`}
                className={styles.linkCursor}
              />
            </a>
            <a href="https://www.facebook.com/job.connectiu/" target="_blank">
              <img
                alt="facebook"
                src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/social/facebook.svg`}
                className={styles.linkCursor}
              />
            </a>
          </div>
          {/* -----------------------Privacy--------------- */}
          <div>
            <a
              target="_blank"
              href="https://www.4th-valley.com/privacypolicy_en"
            >
              <p className={styles.linkCursor}>{t("privacy_policy")}</p>
            </a>
            <p> • </p>
            <Link href="/term-of-use/en">
              <p className={styles.linkCursor}>{t("terms_of_use")}</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
