import React, { useEffect, useState } from "react";
import styles from "./styles.module.scss";
import classNames from "classnames";
import { useTranslation } from "react-i18next";

const InfoGraphics = () => {
  const { t, i18n } = useTranslation();

  return (
    <div className={classNames(styles.textBox)}>
      <div>{t("free_consultation")}</div>
      <div>{t("apply_from")}</div>
      <div>{t("support_multi_language")}</div>
    </div>
  );
};

export default InfoGraphics;
