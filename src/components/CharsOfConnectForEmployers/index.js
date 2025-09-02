import React, { useState } from "react";
import styles from "./styles.module.scss";
import classNames from "classnames";
import Link from "next/link";

const CharsOfConnectForEmployers = () => {
  return (
    <>
      <div className={classNames(styles.charsOfConnect)}>
        <div className={classNames("text-center")}>
          <div className={styles.title}>Connect Job の３つの特長</div>
        </div>
        <div
          className={classNames(
            "d-flex justify-content-around",
            styles.imagesDiv
          )}
        >
          <img
            alt="top-image"
            className={classNames(styles.image)}
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/charsofconnect-foremployers-globe.png`}
          />
          <img
            alt="top-image"
            className={classNames(styles.image)}
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/charsofconnect-foremployers-cycle.png`}
          />
          <img
            alt="top-image"
            className={classNames(styles.image)}
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/charsofconnect-foremployers-check.png`}
          />
        </div>
      </div>
    </>
  );
};

export default CharsOfConnectForEmployers;
