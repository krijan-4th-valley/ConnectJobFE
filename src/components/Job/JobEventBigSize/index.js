// import React from "react";
import classNames from "classnames";
import styles from "./JobEventBigSize.module.scss";
import Link from "next/dist/client/link";
import { useTranslation } from "react-i18next";

const JobEventBigSize = ({ data, link }) => {
  const { t } = useTranslation();
  return (
    <div
      className="container-fluid"
      style={{ paddingRight: "0px", paddingLeft: "0px" }}
    >
      <section className={classNames(styles.outerContainer, "d-flex")}>
        <div
          className={classNames(
            styles.leftImageContainer,
            "col-3 col-sm-5 col-md-7 col-lg-7"
          )}
          style={{
            backgroundImage:
              "url('https://media.istockphoto.com/id/481873894/photo/balloon-over-plain-of-bagan-in-misty-morning-myanmar.jpg?s=612x612&w=0&k=20&c=Y0QXZ9P3X7PxXSyFMYYW5k2xt1GRyiWVfw74HNTQWOo=')",
            backgroundSize: "cover",
            backgroundPosition: "left",
            backgroundRepeat: "no-repeat",
            borderEndStartRadius: "20px",
            borderStartStartRadius: "20px",
          }}
        ></div>
        <div
          className={classNames(
            styles.rightContainer,
            "col-9 col-sm-7 col-md-5 col-lg-5"
          )}
          style={{
            backgroundColor: "rgb(153, 54, 15)",
            color: "rgb(255, 255, 255)",
          }}
        >
          <div className={styles.boxInner}>
            {data.map((item, index) => (
              <div className={classNames(styles.box)} key={index}>
                <h4> {item.content.title} </h4>
                <p> {item.content.data}</p>
              </div>
            ))}
          </div>
          <Link href={link}>
            <div className={classNames(styles.linkButton)}>
              {t("see_detail")}
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default JobEventBigSize;
