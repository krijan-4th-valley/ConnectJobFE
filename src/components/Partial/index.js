import React from "react";
import styles from "./Partial.module.scss";
import classNames from "classnames";
import { useMediaQuery } from "react-responsive";

const Partial = () => {
  const isPhone = useMediaQuery({ query: "(max-width: 576px)" });
  const hRatio = isPhone ? 0.6 : 1;
  return (
    <section id="partial" className="w-100">
      <div
        className={classNames(
          "d-flex justify-content-center flex-column w-100",
          styles.partialList
        )}
      >
        <h2 className={classNames("text-primary")}>Partial Client List</h2>
        <span className={styles.subTitle}>クライアント</span>
        <div className={classNames("row", styles.rowBox)}>
          <div
            className={classNames(
              "col-6 col-sm-4 col-md-3 col-lg-2 d-flex align-items-center",
              styles.imageBox
            )}
          >
            <img
              alt="mercari"
              className={classNames(styles.partialImage)}
              style={{ height: 27 * hRatio }}
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/partial/mercari.png`}
            />
          </div>
          <div
            className={classNames(
              "col-6 col-sm-4 col-md-3 col-lg-2 d-flex align-items-center",
              styles.imageBox
            )}
          >
            <img
              alt="rakuten"
              className={classNames(styles.partialImage)}
              style={{ height: 39 * hRatio }}
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/partial/rakuten.png`}
            />
          </div>
          <div
            className={classNames(
              "col-6 col-sm-4 col-md-3 col-lg-2 d-flex align-items-center",
              styles.imageBox
            )}
          >
            <img
              alt="sony"
              className={classNames(styles.partialImage)}
              style={{ height: 19 * hRatio }}
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/partial/sony.png`}
            />
          </div>
          <div
            className={classNames(
              "col-6 col-sm-4 col-md-3 col-lg-2 d-flex align-items-center",
              styles.imageBox
            )}
          >
            <img
              alt="family-mart"
              className={classNames(styles.partialImage)}
              style={{ height: 32 * hRatio }}
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/partial/family-mart.png`}
            />
          </div>
          <div
            className={classNames(
              "col-6 col-sm-4 col-md-3 col-lg-2 d-flex align-items-center",
              styles.imageBox
            )}
          >
            <img
              alt="uniqlo"
              className={classNames(styles.partialImage)}
              style={{ height: 58 * hRatio }}
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/partial/uniqlo.png`}
            />
          </div>
          <div
            className={classNames(
              "col-6 col-sm-4 col-md-3 col-lg-2 d-flex align-items-center",
              styles.imageBox
            )}
          >
            <img
              alt="abeam"
              className={classNames(styles.partialImage)}
              style={{ height: 30 * hRatio }}
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/partial/ana.png`}
            />
          </div>

          <div
            className={classNames(
              "col-6 col-sm-4 col-md-3 col-lg-2 d-flex align-items-center",
              styles.imageBox
            )}
          >
            <img
              alt="jtekt"
              className={classNames(styles.partialImage)}
              style={{ height: 55 * hRatio }}
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/partial/jtekt.png`}
            />
          </div>
          <div
            className={classNames(
              "col-6 col-sm-4 col-md-3 col-lg-2 d-flex align-items-center",
              styles.imageBox
            )}
          >
            <img
              alt=""
              className={classNames(styles.partialImage)}
              style={{ height: 55 * hRatio }}
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/partial/mitsubishi.png`}
            />
          </div>
          <div
            className={classNames(
              "col-6 col-sm-4 col-md-3 col-lg-2 d-flex align-items-center",
              styles.imageBox
            )}
          >
            <img
              alt="nissan"
              className={classNames(styles.partialImage)}
              style={{ height: 65 * hRatio }}
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/partial/nissan.png`}
            />
          </div>
          <div
            className={classNames(
              "col-6 col-sm-4 col-md-3 col-lg-2 d-flex align-items-center",
              styles.imageBox
            )}
          >
            <img
              alt="yahoo"
              className={classNames(styles.partialImage)}
              style={{ height: 33 * hRatio }}
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/partial/yahoo-japan.png`}
            />
          </div>
          <div
            className={classNames(
              "col-6 col-sm-4 col-md-3 col-lg-2 d-flex align-items-center",
              styles.imageBox
            )}
          >
            <img
              alt="deloitle"
              className={classNames(styles.partialImage)}
              style={{ height: 24 * hRatio }}
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/partial/deloitle.png`}
            />
          </div>

          <div
            className={classNames(
              "col-6 col-sm-4 col-md-3 col-lg-2 d-flex align-items-center",
              styles.imageBox
            )}
          >
            <img
              alt="ana"
              className={classNames(styles.partialImage)}
              style={{ height: 33 * hRatio }}
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/partial/abeam.jpeg`}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partial;
