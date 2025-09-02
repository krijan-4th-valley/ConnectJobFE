import React from "react";
import Link from "next/link";
import styles from "./Breadcrumbs.module.scss";

const Breadcrumbs = (props) => {
  const { items } = props;
  return (
    <ul className={styles.breadcrumb}>
      {items.map(
        (item, index) =>
          item && (
            <li key={`item_breadcrumbs_${index}`}>
              {item.path ? (
                <Link href={item.path}>
                  <a>{item.name}</a>
                </Link>
              ) : (
                item.name
              )}
            </li>
          )
      )}
    </ul>
  );
};

export default Breadcrumbs;
