import React from "react";
import classNames from "classnames";

import styles from "./SearchJobFilter.module.scss";
import Checkbox from "../Fields/Checkbox";

function SearchJobFilterItem({ title, filters, hasBorder, onChange }) {
  const handleChange = (e) => {
    // e.preventDefault();//nerver call this one
    const name = e.target.name;
    const checked = e.target.checked;
    onChange && onChange({ name, checked, title });
  };
  return (
    <div
      className={classNames(
        styles.filterItem,
        hasBorder ? styles.border : undefined
      )}
    >
      <div className={classNames(styles.itemTitle)}>{title.label}</div>
      <div className="row mb-2">
        {filters.map((filter, idx) => (
          <Checkbox
            label={filter.label}
            name={filter.name}
            style={`col-6 ${styles.checkbox}`}
            key={`item_checkbox_${idx}`}
            onChange={handleChange}
            labelStyle={styles.labelStyle}
            checked={filter.checked}
          />
        ))}
      </div>
    </div>
  );
}

export default SearchJobFilterItem;
