import React from "react";
import styles from "./iconBar.module.scss";
import { RiFacebookFill } from "react-icons/ri";
import { GrInstagram } from "react-icons/gr";
import { FaLinkedinIn } from "react-icons/fa";
import { BiLinkAlt } from "react-icons/bi";
import classNames from "classnames";

const IconBar = () => {
  return (
    <div className={classNames(styles.icon_bar)}>
      <a
        href="https://www.facebook.com/connectjob.japan"
        target="_blank"
        className={classNames(styles.facebook)}
      >
        <RiFacebookFill style={{ color: "#ffffff" }} />
      </a>

      <a
        href="https://www.instagram.com/connectjobjapan/"
        target="_blank"
        className={classNames(styles.instagram)}
      >
        <GrInstagram style={{ color: "#ffffff" }} />
      </a>

      <a
        href="https://www.linkedin.com/showcase/job-connectiu"
        target="_blank"
        className={classNames(styles.linkedIn)}
      >
        <FaLinkedinIn style={{ color: "#ffffff" }} />
      </a>

      <a
        href="https://line.me/R/ti/p/%40832hvnlp"
        target="_blank"
        className={classNames(styles.link)}
      >
        <BiLinkAlt />
      </a>
    </div>
  );
};

export default IconBar;
