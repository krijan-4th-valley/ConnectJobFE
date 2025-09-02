import classNames from "classnames";
import Link from "next/link";
import { BsLaptop } from "react-icons/bs";
import { HiOutlineCurrencyYen } from "react-icons/hi";
import { MdOutlineLocationOn } from "react-icons/md";
import JobTag from "../JobTag";
import styles from "./SearchJobGrid.module.scss";
const SearchJobItemSp = ({ item, files, tags, category }) => {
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
    <div className={classNames(styles.searchJobItem)}>
      <div className={classNames(styles.img)}>
        <img
          src={
            files?.company_logo ||
            `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/logo.svg`
          }
          alt={title}
          className={styles.logo}
        />{" "}
        <div>
          <span className={styles.companyName}>{customText10}</span>
          {customText19 && (
            <div className="d-flex flex-row align-items-center mt-2">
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

      <div className={classNames("d-flex flex-row justify-content-start")}>
        <div className={classNames("d-flex flex-column")}>
          <div className="d-flex flex-row mt-2"></div>
          {/* <span
            className={styles.jobShortDesc}
            dangerouslySetInnerHTML={{
              __html: description.substr(0, Math.min(description.length, 60)),
            }}
          /> */}
          <span className={classNames(styles.jobShortDesc)}>{title}</span>
          <div className="row m-0">
            <JobTag tags={tags} />
          </div>
          <div className="flex-1 mt-3">
            <div className="d-flex flex-row">
              <div className="d-flex flex-row align-items-center">
                <HiOutlineCurrencyYen
                  className={classNames(styles.iconSalary)}
                />
                <span className={classNames(styles.textSalary)}>
                  {customTextBlock3 ? customTextBlock3 : 0}
                  {` `}
                  {salaryUnit}
                </span>
              </div>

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
            </div>
          </div>
        </div>
      </div>
      <Link
        href={
          category
            ? category.startsWith("fair-list")
              ? `/fair-event/${id}?fairtype=${category.split("&")[1]}`
              : `/job-detail/${id}?ref=${category}`
            : `/job-detail/${id}`
        }
      >
        <button className={classNames("btn btn-primary", styles.btnDetail)}>
          See Detail
        </button>
      </Link>
    </div>
  );
};

export default SearchJobItemSp;
