"use client";

import React from "react";
import styles from "./styles.module.scss";
import NewLineToBr from "~/components/NewLineToBr";
import classNames from "classnames";

interface CheckboxProps {
  name: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  checked?: boolean;
  label: string;
  style?: string;
  labelStyle?: string;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  defaultValue?: boolean;
}

function Checkbox({
  name,
  value,
  onChange,
  checked,
  label,
  style,
  labelStyle,
  onBlur,
  disabled,
  defaultValue,
}: CheckboxProps) {
  return (
    <div className={classNames(styles.boxCheckbox, style)}>
      <label className={classNames(styles.container, labelStyle ?? {})}>
        <NewLineToBr>{label}</NewLineToBr>
        <input
          type="checkbox"
          name={name}
          id={name}
          // defaultChecked={defaultValue}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          checked={checked}
        />
        <span className={styles.checkmark}></span>
      </label>
    </div>
  );
}

export default Checkbox;
