import React from "react";
import Select from "react-select";
import makeAnimated from "react-select/animated";

const animatedComponents = makeAnimated();

const AnimatedMulti = ({ options, name, id, onChange, onBlur, defaultValue }) => {
  const normalizeValue = (value, options) => {
    if (!value) return [];
    return Array.isArray(value)
      ? value.map((item) =>
          typeof item === "string"
            ? options.find((opt) => opt.value === item) || null
            : item
        ).filter(Boolean)
      : [];
  };

  const normalizedValue = normalizeValue(defaultValue, options);

  return (
    <Select
      placeholder="Select options"
      closeMenuOnSelect={false}
      components={animatedComponents}
      isMulti
      options={options}
      name={name}
      id={id}
      onChange={(selectedOptions) => {
        const selectedValues = selectedOptions
          ? selectedOptions.map((opt) => opt.value) // Extract only the `value`
          : [];
        onChange(selectedValues); // Pass only the values to Formik
      }}
      onBlur={onBlur}
      value={normalizedValue} // Display selected options properly
    />
  );
};

export default AnimatedMulti;