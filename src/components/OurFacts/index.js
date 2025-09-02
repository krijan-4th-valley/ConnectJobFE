import React, { useState } from "react";
import { useDispatch } from "react-redux";
import styles from "./OurFacts.module.scss";
import classNames from "classnames";
import { useTranslation } from "react-i18next";

const OurFacts = (props) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  return (
    <section id="ourFacts" className="w-100">
      <div
        className={classNames(
          "d-flex justify-content-center flex-column w-100",
          styles.ourFacts
        )}
      >
        <div className={styles.one}>
          <h2>{t("our_facts")}</h2>
        </div>
        <div className={classNames("d-flex w-100", styles.box)}>
          <div className={styles.rowBox}>
            <div
              className={classNames(
                "d-flex justify-content-between",
                styles.imageBox
              )}
            >
              <img
                alt="result-icon01"
                src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/our_facts/result-icon01.png`}
              />
              <div className={styles.content}>
                {t("to_connect_job")} {t("cj_support_hub_hunt_in_jp")}
              </div>
            </div>
            <div
              className={classNames(
                "d-flex justify-content-center",
                styles.imageBox
              )}
            >
              <img
                alt="result-icon02"
                src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/our_facts/result-icon02.png`}
              />
              <div className={styles.content}>{t("registered_users")}</div>
            </div>
            <div
              className={classNames(
                "d-flex justify-content-center",
                styles.imageBox
              )}
            >
              <img
                alt="result-icon03"
                src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/our_facts/result-icon03.png`}
              />
              <div className={styles.content}>{t("career_events_covid")}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurFacts;
