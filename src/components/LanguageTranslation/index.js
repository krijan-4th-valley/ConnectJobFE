import React from "react";
import { useTranslation } from "react-i18next";
import classNames from "classnames";
import styles from "./LanguageTranslation.module.scss";
import { useState } from "react";

const LanguageTranslation = ({ signedIn = false, ProfileType }) => {
  const { i18n } = useTranslation();
  const [show, setShow] = useState(false);

  const handleChangeLanguage = (e) => {
    // console.log({ e });
    setShow(false);
    i18n.changeLanguage(e);
  };
  const Language = ({ la = "en" }) => {
    return (
      <>
        {la === "en" ? (
          <div
            className={classNames(styles.item)}
            onClick={() => setShow(!show)}
          >
            <img
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/usa.webp`}
            ></img>
            <span>EN</span>
          </div>
        ) : (
          <div
            className={classNames(styles.item)}
            onClick={() => setShow(!show)}
          >
            <img
              style={{
                borderRadius: "50%",
                boxShadow:
                  "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
              }}
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/japan.png`}
            />
            <span>JP</span>
          </div>
        )}
      </>
    );
  };
  return (
    <>
      {" "}
      {ProfileType === "no_profile" ? (
        ""
      ) : (
        <div style={{ marginRight: !signedIn ? "3rem" : "0rem" }}>
          <div className={classNames(styles.language)}>
            <Language la={i18n.language} />
            <div
              className={classNames(
                styles.dropItems,
                show ? styles.show : styles.showOff
              )}
            >
              <div
                className={classNames(styles.item)}
                onClick={() => {
                  handleChangeLanguage("ja");
                }}
              >
                <img
                  style={{
                    borderRadius: "50%",
                    boxShadow:
                      "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
                  }}
                  src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/japan.png`}
                />
                <span>JP</span>
              </div>
              <div
                className={classNames(styles.item)}
                onClick={() => handleChangeLanguage("en")}
              >
                <img
                  src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/usa.webp`}
                ></img>
                <span>EN</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LanguageTranslation;
