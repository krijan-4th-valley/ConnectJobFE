import classNames from "classnames";
import styles from "./SlideJobEventItem.module.scss";
// import {AspectRatio} from "react-aspect-ratio";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { HiOutlineArrowSmRight } from "react-icons/hi";

const SlideJobEventItem = ({
  title,
  content,
  link,
  style,
  eventType,
  jobLink,
}) => {
  const { t } = useTranslation();
  const renderContent = () => (
    <div
      className={classNames("d-flex flex-row", styles.slideJobEventItem, style)}
    >
      <div className="w-100">
        <div className={classNames(styles.leftBox)}>
          {/* <AspectRatio ratio="256/486"> */}
          <div className={classNames("d-flex flex-column", styles.carouselBg)}>
            <div className={styles.ploygonOverlay}>
              <div className={styles.textHead}>
                <div> {title} </div>
              </div>
              <div className={styles.content}>{content}</div>

              {link ? (
                <div className="d-flex">
                  {/* ----------------button----------------------- */}
                  <Link href={link}>
                    <button
                      className={
                        eventType === "selection-event"
                          ? classNames(
                              styles.badgeSelection,
                              styles.whiteBadge,
                              "btn btn-transparent p-0 m-0 d-flex flex-row justify-content-center"
                            )
                          : classNames(
                              styles.badge,
                              styles.whiteBadge,
                              "btn btn-transparent p-0 m-0 d-flex flex-row justify-content-center"
                            )
                      }
                    >
                      <span>
                        {" "}
                        {eventType === "selection-event"
                          ? t("look_events")
                          : t("inside_view_more")}
                      </span>
                      <span>
                        {" "}
                        <HiOutlineArrowSmRight />
                      </span>
                    </button>
                  </Link>
                  {/* ----------job list button -------------- */}
                  {eventType === "selection-event" && (
                    <Link href={jobLink}>
                      <button
                        style={{ marginLeft: "20px" }}
                        className={classNames(
                          styles.jobOpeningBadge,
                          "btn btn-transparent p-0 d-flex flex-row justify-content-center"
                        )}
                      >
                        <span> {t("job_opening")} </span>
                        <span>
                          {" "}
                          <HiOutlineArrowSmRight />
                        </span>
                      </button>
                    </Link>
                  )}
                </div>
              ) : (
                <div className="mt-5 mb-5"></div>
              )}
            </div>
          </div>
          {/* </AspectRatio> */}
        </div>
      </div>
    </div>
  );
  return link ? renderContent() : "";
};

export default SlideJobEventItem;
