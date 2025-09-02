import React from "react";
import styles from "./CompanyInfo.module.scss";
import classNames from "classnames";
import "react-multi-carousel/lib/styles.css";

const CompanyInfo = (props) => {
  const { jobOrder } = props;
  const datas = [
    {
      title: "Company name",
      content: jobOrder?.customText10,
    },
    {
      title: "Address",
      content: jobOrder?.customTextBlock1
    },
    {
      title: "Establish",
      content: jobOrder?.customInt2,
    },
    {
      title: "Number of employees",
      content: jobOrder?.customText11,
    },
    {
      title: "Website",
      link: jobOrder?.customText18,
    },
  ];

  const renderItem = (item, idx) => (
    <div key={`company_info_${idx}`} className="d-flex flex-column w-100">
      <span className={styles.title}>{item.title}</span>
      <span className={styles.content}>{item.content}</span>
      <div className={styles.link}>
        <a href={item.link} target="_blank">{item.link}</a>
      </div>
    </div>
  );
  return (
    <div className={classNames("d-flex flex-column", styles.companyInfo)}>
      {/* <h2>Company info</h2> */}
      {datas.map((item, idx) => renderItem(item, idx))}
    </div>
  );
};

export default CompanyInfo;
