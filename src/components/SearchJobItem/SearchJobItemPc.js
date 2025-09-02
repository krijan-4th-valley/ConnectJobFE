import classNames from "classnames";
import Link from "next/link";
import { BsLaptop } from "react-icons/bs";
import { HiOutlineCurrencyYen } from "react-icons/hi";
import { MdOutlineLocationOn } from "react-icons/md";
import JobTag from "../JobTag";
import styles from "./SearchJobItem.module.scss";
const SearchJobItemPc = ({ item, files, tags, category }) => {
  let {
    id,
    title,
    customText19,
    customText10,
    customText21,
    customTextBlock3,
  } = item;
  let salaryUnit = "Yen";
  return (
    <Link
      href={
        category
          ? category.startsWith("fair-list")
            ? `/fair-event/${id}?fairtype=${category.split("&")[1]}`
            : `/job-detail/${id}?ref=${category}`
          : `/job-detail/${id}`
      }
    >
      <div className={classNames(styles.searchJobItem)}>
        <div className={classNames(styles.topItem)}>
          <img
            src={
              files?.company_logo ||
              `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/logo.svg`
            }
            alt={title}
            className={styles.logo}
          />
          <div className={classNames(styles.topText)}>
            <span className={styles.companyName}>{customText10}</span>

            <span className={classNames(styles.jobShortDesc, "mt-2")}>
              {title}
            </span>

            <div className="row  m-0 mt-3">
              <JobTag tags={tags} />
            </div>
          </div>
        </div>

        <div className={classNames(styles.bottomItem)}>
          <div className={classNames(styles.iconss)}>
            <HiOutlineCurrencyYen className={classNames(styles.iconSalary)} />
            <span className={classNames(styles.textSalary)}>
              {customTextBlock3 ? customTextBlock3 : 0}
              {` `}
              {salaryUnit}
            </span>

            {customText21 &&
              (() => {
                let items = customText21;
                if (typeof items === "string") {
                  try {
                    items = JSON.parse(items);
                  } catch {
                    items = [items]; // fallback: treat as single item
                  }
                }
                if (!Array.isArray(items)) items = [items];
                return (
                  <div className="d-flex flex-row align-items-center">
                    <BsLaptop className={classNames(styles.iconInterview)} />
                    {items.map((item, index) => (
                      <span
                        key={index}
                        className={classNames(styles.textInterview)}
                      >
                        {item}
                        {index + 1 !== items.length && ","}
                      </span>
                    ))}
                  </div>
                );
              })()}
            {customText19 && (
              <div className="d-flex flex-row align-items-center ">
                <MdOutlineLocationOn
                  className={classNames(styles.iconLocation)}
                />
                <span className={classNames(styles.textLocation)}>
                  {customText19}
                </span>
              </div>
            )}
          </div>
        </div>

        <button className={classNames("btn btn-primary", styles.btnDetail)}>
          See Detail
        </button>
      </div>
    </Link>
  );
};

export default SearchJobItemPc;
