import classNames from "classnames";
import styles from "./ConnectJobFeature.module.scss";
// import NewLineToBr from "../NewLineToBr";
import { useTranslation } from "react-i18next";

const ConnectJobFeature = (props) => {
  const { t, i18n } = useTranslation();

  const servicesStaticData = [
    {
      id: t("services.services1.id"),
      title: t("services.services1.title"),
      content: t("services.services1.content"),
      images: t("services.services1.images"),
    },
    {
      id: t("services.services2.id"),
      title: t("services.services2.title"),
      content: t("services.services2.content"),
      images: t("services.services2.images"),
    },
    {
      id: t("services.services3.id"),
      title: t("services.services3.title"),
      content: t("services.services3.content"),
      images: t("services.services3.images"),
    },
    {
      id: t("services.services4.id"),
      title: t("services.services4.title"),
      content: t("services.services4.content"),
      images: t("services.services4.images"),
    },
  ];

  return (
    <div>
      <section
        // id="connectJobFeature"
        className={classNames(
          "d-flex justify-content-center flex-column w-100",
          styles.feature
        )}
      >
        {" "}
        <div className={classNames(styles.sectionBackground)}>
          <div className={styles.one}>
            <h2>
              {/* {t("our_services")}  */}
              Supports on Connect Job
            </h2>
          </div>
          <div className={classNames("d-flex w-100", styles.box)}>
            <div className={classNames(styles.rowBox)}>
              {servicesStaticData.map((data, index) => (
                <div
                  className={classNames(
                    "d-flex justify-content-center",
                    styles.imageBox
                  )}
                  key={index}
                >
                  <img
                    alt="free"
                    className={classNames(styles.partialImage)}
                    src={data.images}
                  />
                  <div style={{ padding: "0px 20px" }}>
                    <p>{data.title} </p>
                    <div className={styles.content}>{data.content}</div>{" "}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ConnectJobFeature;
