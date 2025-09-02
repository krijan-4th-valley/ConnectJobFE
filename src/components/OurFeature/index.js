import React, { useState } from "react";
import { useDispatch } from "react-redux";
import styles from "./OurFeature.module.scss";
import classNames from "classnames";
import { ourFeatures } from "~/constant";

const OurFeature = (props) => {
  const dispatch = useDispatch();
  const { typeIdx } = props;
  const features = ourFeatures[typeIdx];

  return (
    <section
      id="ourFeature"
      className={classNames(
        "d-flex justify-content-center flex-column w-100",
        styles.ourFeature
      )}
    >
      <h2>Our feature</h2>
      <div className={classNames("d-flex w-100", styles.box)}>
        {features.map((feature, idx) => (
          <React.Fragment key={`${idx}`}>
            <div className={idx === 4 ? styles.fakeDiv : {}}></div>
            <div className={styles.feature}>
              <div>
                <span>{feature.textOver}</span>
              </div>
              <div className="d-flex justify-content-center py-4">
                <img
                  alt="feature_4"
                  className={classNames(styles.partialImage)}
                  src={feature.imageLink}
                />
              </div>
              <div>
                <span>{feature.textUnder}</span>
              </div>
            </div>
            <div className={idx === 4 ? styles.fakeDiv : {}}></div>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default OurFeature;
