import React, { useContext } from "react";
import classnames from "classnames";
import styles from "./styles.module.scss";
import { useFieldInputStore } from "~/store";
import InputCheckbox from "./Checkbox";
import NewLineToBr from "~/components/NewLineToBr";
import AnimatedMulti from "./AnimatedMulti";

export const subcategoriesData = {
  Sales: [
    "New Business Development Sales",
    "Channel Sales/Partner Sales",
    "Sales Planning/Account Planner",
    "Route Sales",
    "Inside Sales",
    "Sales Manager/Sales Management",
    "Sales Planning",
    "Overseas Sales",
    "Sales Engineer/Technical Sales (FAE)",
    "Medical Sales (MR/MS)",
    "Customer Success",
  ],
  "Planning/Marketing": [
    "Marketing/Advertising/Promotion/PR",
    "Business Planning/Management",
    "Web Consultant/SEO/SEM",
    "Product Planning/Service Planning",
  ],
  "Accounting/Management/Back Office": [
    "Human Resources/General Affairs",
    "Finance/Accounting",
    "Public Relations/Investor Relations",
    "Legal/Compliance/Intellectual Property/Patents",
  ],
  "Assistant/Administrative/Office Work": [
    "General Administration/Sales Support/General Affairs/Secretary",
    "Interpreter/Translator",
    "Logistics Management/Trade Affairs",
    "Customer Service (CS)/User Support",
  ],
  "Engineer/Technical (IT/Information Technology)": [
    "System development (Web/Open systems)",
    "System development (Mobile systems)",
    "System development (General-purpose systems/Mainframe development)",
    "System development (Control/Embedded Systems)",
    "Network/Server Monitoring, Operations, Maintenance, Technical Support, Other System-related tasks",
    "Network/Server Design and Construction",
    "Package Software/Middleware Development",
    "Project Manager (PM)/Project Leader (PL)",
    "In-house Information System Engineer (In-house SE)",
    "Product manager (PdM)",
    "IT consultant/Presales",
    "Data engineer/Data analyst/Data scientist",
  ],
  "Creative (Web Design related)": [
    "Web designer/UI/UX designer",
    "Web coder/HTML coder",
    "Web producer/Web director",
    "Web service/content planning",
    "Web writer/Web editor",
  ],
  "Creative (Game/Multimedia related)": [
    "Producer/Director/Planner",
    "Game Programmer",
    "Graphic/CG Designer",
    "Video/Movie Production",
  ],
  "Engineer/Technical (Electrical/Electronic/Mechanical/Semiconductor)": [
    "Production Technology (Equipment), Production Management, Process Development",
    "Automotive, Construction Machinery, Transportation Equipment",
    "Analog/Digital Semiconductor, System, Circuit Design",
    "Precision Equipment, Electronic Equipment, Measurement Equipment",
    "CAD Operator",
  ],
  "Service (Human Resources/Retail/Medical)": [
    "Store Manager, Sales, Store Management, Customer Service",
    "Supervisor (SV)/Area Manager",
    "Medical, Welfare and Nursing Services",
    "Career advisor/coordinator/counselor",
    "Purchasing/Procurement/MD/Buyer/Store Development",
    "Call Center Management/Operator",
    "Others",
  ],
  "Professional (Finance/Real Estate/Consulting/Legal)": [
    "Finance, Insurance & Financial Planner (FP)",
    "Real Estate/Housing Consultant",
    "Management/Strategic Consultant",
    "Finance & Accounting Consultant",
    "Organization/Human Resources Consultant",
    "Other consulting/professional related",
  ],
  "Architectural Design/Civil Engineering/Plant": [
    "Construction Management/Environmental Survey/Analysis",
    "Surveying, design, cost estimation, instrumentation",
    "Other construction/civil engineering/plant related",
  ],
  "Management/CxO": [
    "CEO/Corporate Planning/Corporate Administration",
    "COO",
    "CTO/CIO",
    "CFO",
    "CMO",
  ],
  Others: [],
};
function FieldInput(props) {
  let {
    label,
    name,
    type,
    data,
    filter,
    propertyCompare,
    colClassName,
    propertyItem,
    propertyLabel,
    required,
    autoComplete,
    textNote,
    className,
    itemType,
    childFields,
    propertyOther,
    addOptionOther,
    labelClassName,
    onClick,
  } = props;
  const { formik } = useFieldInputStore();
  const { handleChange, handleBlur, setFieldValue, values, touched, errors } =
    formik || {};

  if (propertyOther && values[propertyOther] !== "other") {
    return <></>;
  }

  if (values["school"] !== "Others") {
    values["school_other"] = "";
    if (name === "school_other") {
      required = false;
    }
  } else {
    if (name === "school_other") {
      label = "Other school name（他の学校名）";
    }
  }

  // Reusable function to handle "Others" logic
  const handleOthersLogic = (valueArray, otherFieldName, currentFieldName) => {
    if (Array.isArray(valueArray) && valueArray.includes("Others")) {
      if (name === otherFieldName) {
        label = "Please Specify";
      }
    } else {
      values[otherFieldName] = "";
      if (name === otherFieldName) {
        required = false;
      }
    }
  };

  // Programming language
  const programmingExperienceValue = Array.isArray(
    values.availabe_programming_language
  )
    ? values.availabe_programming_language
    : [];
  handleOthersLogic(
    programmingExperienceValue,
    "availabe_programming_language_other",
    name
  );

  // Framework
  const frameworkValue = Array.isArray(values.available_framework)
    ? values.available_framework
    : [];
  handleOthersLogic(frameworkValue, "available_framework_other", name);

  // prefecture login
  const prefectureValue = Array.isArray(values.prefecture_reside)
    ? values.prefecture_reside
    : [];
  handleOthersLogic(prefectureValue, "prefecture_reside_other", name);

  if (type === "wrapper") {
    return (
      <div className={className}>
        {childFields &&
          childFields.map((it, index) => (
            <FieldInput {...it} key={`child_field_input_${index}`} />
          ))}
      </div>
    );
  }
  // Handle rendering for button type
  else if (type === "button") {
    return (
      <div className="form-group">
        <button
          type="button" // Ensure type is button
          className={classnames("btn", styles.btn)} // Add your button styles
          onClick={onClick} // Call the onClick function passed as prop
        >
          {label} {/* Button label */}
        </button>
      </div>
    );
  } else if (type === "multi_input") {
    const listCol = name.map((itemName, index) => {
      switch (itemType[index]) {
        case "array_select":
          return (
            <div className={colClassName[index]} key={`${itemName}_${index}`}>
              <select
                className={`${
                  errors[itemName]
                    ? classnames("form-control", styles.fieldError)
                    : "form-control"
                }`}
                name={itemName}
                id={itemName}
                value={values[itemName]}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                <option value="" />
                {/* Telephone country code only */}
                {data[index] &&
                  data[index].map((it, index) => (
                    <option
                      key={`${name}_${index}`}
                      value={
                        it[propertyItem].split(",")[
                          it[propertyItem].split(",").length - 1
                        ] ?? it
                      }
                    >
                      {propertyLabel
                        ? it[propertyLabel]
                        : (it[propertyItem].split(",")[
                            it[propertyItem].split(",").length - 1
                          ] ?? it)}
                    </option>
                  ))}
              </select>

              {errors[name[index]] && touched[name[index]] && (
                <span className="text-danger">{errors[name[index]]}</span>
              )}
            </div>
          );
        case "number":
        case "text":
          return (
            <div className={colClassName[index]} key={`${itemName}_${index}`}>
              <input
                name={itemName}
                id={itemName}
                type={itemType[index]}
                className={`${
                  errors[itemName]
                    ? classnames("form-control", styles.fieldError)
                    : "form-control"
                }`}
                value={values[itemName]}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete={autoComplete}
              />
              {errors[name[index]] && touched[name[index]] && (
                <span className="text-danger">{errors[name[index]]}</span>
              )}
            </div>
          );
        default:
          return <></>;
      }
    });

    return (
      <div className={classnames("form-group", styles.formMB)}>
        <div
          className={classnames(
            styles.textLabel,
            required ? styles.txtRequired : {},
            labelClassName ?? {}
          )}
        >
          <NewLineToBr>{label}</NewLineToBr>
        </div>
        <div className="row">{listCol}</div>
      </div>
    );
  } else if (type === "column_array_select") {
    const listCol = name.map((itemName, index) => (
      <div className={colClassName} key={`${itemName}_${index}`}>
        <select
          name={itemName}
          id={itemName}
          className={`${
            errors[itemName]
              ? classnames("form-control", styles.fieldError)
              : "form-control"
          }`}
          value={values[itemName]}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          <option value="" />
          {data[index] &&
            data[index].map((value, index) => (
              <option key={`${itemName}_${index}`} value={value}>
                {value}
              </option>
            ))}
        </select>

        {errors[name[index]] && touched[name[index]] && (
          <span className="text-danger">{errors[name[index]]}</span>
        )}
      </div>
    ));

    return (
      <div className={classnames("form-group", styles.formMB)}>
        <div
          className={classnames(
            styles.textLabel,
            required ? styles.txtRequired : {},
            labelClassName ?? {}
          )}
        >
          <NewLineToBr>{label}</NewLineToBr>
        </div>
        <div className="row">{listCol}</div>
      </div>
    );
  } else if (type === "checkbox_agree") {
    return (
      <div className={classnames(styles.formMB)}>
        <div className={classnames(styles.boxCheckAgree)}>
          <InputCheckbox
            label={label}
            name={name}
            value={values[name]}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>
        {errors[name] && touched[name] && (
          <div className="text-danger">{errors[name]}</div>
        )}
      </div>
    );
  } else {
    const renderField = (fieldType = type) => {
      switch (fieldType) {
        case "array_select":
          // console.log("values", values, name);
          return (
            <>
              <select
                className={`${
                  errors[name]
                    ? classnames("form-control", styles.fieldError)
                    : "form-control"
                }`}
                name={name}
                id={name}
                value={values[name]}
                onChange={(e) => {
                  handleChange(e);
                  // handleOnChangeSchoolCountry(e);
                  // If the category changes, reset the subcategory
                  // if (name === "experienced_occupation") {
                  //   setFieldValue("experienced_occupation_sub_category", ""); // Reset subcategory when main category changes
                  // }
                }}
                onBlur={handleBlur}
              >
                {/* this is for showing empty string in the select if there is  no nationality_2 in saviourdb.userInfo */}
                {(() => {
                  {
                    if (name == "nationality_2" && values[name] !== "") {
                      return;
                    } else {
                      return <option value="" />;
                    }
                  }
                })()}
                {Array.isArray(data) &&
                  data.map((it, index) => {
                    {
                      if (
                        name === "nationality_2" &&
                        values["nationality"] === (it[propertyItem] ?? it)
                      ) {
                        return;
                      } else if (
                        name === "nationality" &&
                        values["nationality_2"] === (it[propertyItem] ?? it)
                      ) {
                        return;
                      } else if (
                        name === "nationality" ||
                        name === "nationality_2" ||
                        name === "residence_country"
                      ) {
                        if (it[propertyItem] !== "Others") {
                          return (
                            <option
                              key={`${name}_${index}`}
                              value={it[propertyItem] ?? it}
                            >
                              {propertyLabel
                                ? it[propertyLabel]
                                : (it[propertyItem] ?? it)}
                            </option>
                          );
                        }
                      } else if (name === "school") {
                        if (it.valueEN === values["school_country"]) {
                          return it.children.map((child, index) => {
                            if (child.valueEN !== "Others") {
                              return (
                                <option
                                  key={`${name}_${index}`}
                                  value={child.valueEN}
                                >
                                  {child.valueEN}
                                </option>
                              );
                            }
                          });
                        }
                      } else {
                        return (
                          <option
                            key={`${name}_${index}`}
                            value={it[propertyItem] ?? it}
                          >
                            {propertyLabel
                              ? it[propertyLabel]
                              : (it[propertyItem] ?? it)}
                          </option>
                        );
                      }
                    }
                  })}
                {(() => {
                  if (
                    name === "nationality" ||
                    name === "nationality_2" ||
                    name === "residence_country" ||
                    name === "school"
                  ) {
                    return <option value="Others">Others</option>;
                  }
                })()}

                {/* Trial here only */}
                {/* Display experienced_occupation_sub_category when experienced_occupation has a value */}
                {/* Subcategory selection */}
              </select>

              {(name === "desired_occupation" ||
                (name.startsWith("experience_") &&
                  name.endsWith("_occupation"))) && (
                <>
                  <select
                    className={`${
                      errors[name]
                        ? classnames("form-control", styles.fieldError)
                        : "form-control"
                    }`}
                    name={`${name}_sub_category`}
                    id={`${name}_sub_category`}
                    value={values[`${name}_sub_category`] || ""} // Handles empty values
                    onChange={handleChange}
                    onBlur={handleBlur}
                  >
                    <option value="">Select a subcategory</option>
                    {subcategoriesData[values[name]]?.map((sub, subIndex) => (
                      <option
                        key={`${name}_sub_category_${subIndex}`}
                        value={sub}
                      >
                        {sub}
                      </option>
                    ))}
                  </select>

                  {/* Text box for "Others" category */}
                  {values[`${name}_sub_category`] === "Others" && (
                    <input
                      type="text"
                      className="form-control mt-2" // Optional margin for spacing
                      name={`other_${name}_sub_category`}
                      id={`other_${name}_sub_category`}
                      placeholder="Please specify..."
                      value={values[`other_${name}_sub_category`] || ""} // Handles empty values
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  )}
                </>
              )}
            </>
          );
        case "array_filter_select":
          let dataFilter = [];
          if (values[filter] && data) {
            let newDataFilter = data.filter(
              (it) => it[propertyCompare] === values[filter]
            );
            dataFilter = [...dataFilter, ...newDataFilter];
          }
          return (
            <select
              className={`${
                errors[name]
                  ? classnames("form-control", styles.fieldError)
                  : "form-control"
              }`}
              name={name}
              id={name}
              value={values[name]}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <option value="" />
              {dataFilter.map((it, index) => (
                <option key={`${name}_${index}`} value={it[propertyItem] ?? it}>
                  {it[propertyItem] ?? it}
                </option>
              ))}
              {addOptionOther && <option value="other">{"Other"}</option>}
            </select>
          );
        case "array_group_select":
          const listOption =
            data &&
            data.map((it, index) => {
              if (it.data !== "") {
                return (
                  <optgroup
                    key={`${name}_${index}`}
                    label={it[propertyItem] ?? it}
                  >
                    {it.data &&
                      it.data.map((item, indx) => (
                        <option
                          key={`${name}_${index}_${indx}`}
                          value={item.name}
                        >
                          {item.name}
                        </option>
                      ))}
                  </optgroup>
                );
              } else {
                return (
                  <option
                    key={`${name}_${index}`}
                    value={it[propertyItem] ?? it}
                  >
                    {it[propertyItem] ?? it}
                  </option>
                );
              }
            });
          return (
            <select
              className={`${
                errors[itemName]
                  ? classnames("form-control", styles.fieldError)
                  : "form-control"
              }`}
              name={name}
              id={name}
              value={values[name]}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <option value="" />
              {listOption}
            </select>
          );
        case "text":
        case "email":
        case "password":
        case "number":
          return (
            <>
              {name === "school_other" ? (
                values["school"] === "Others" ? (
                  <input
                    name={name}
                    id={name}
                    type={fieldType}
                    className={`${
                      errors[name]
                        ? classnames("form-control", styles.fieldError)
                        : "form-control"
                    }`}
                    value={values[name]}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete={autoComplete}
                  />
                ) : null
              ) : (
                <input
                  name={name}
                  id={name}
                  type={fieldType}
                  className={`${
                    errors[name]
                      ? classnames("form-control", styles.fieldError)
                      : "form-control"
                  }`}
                  value={values[name]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  autoComplete={autoComplete}
                />
              )}
            </>
          );
        case "text1":
          return (
            <>
              {name === "availabe_programming_language_other" &&
                (Array.isArray(programmingExperienceValue) &&
                programmingExperienceValue.includes("Others") ? (
                  <input
                    name={name}
                    id={name}
                    type={fieldType}
                    className={`${
                      errors[name]
                        ? classnames("form-control", styles.fieldError)
                        : "form-control"
                    }`}
                    value={values[name]}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete={autoComplete}
                  />
                ) : null)}
            </>
          );
        case "text2":
          return (
            <>
              {" "}
              {name === "available_framework_other" &&
                (Array.isArray(frameworkValue) &&
                frameworkValue.includes("Others") ? (
                  <input
                    name={name}
                    id={name}
                    type={fieldType}
                    className={`${
                      errors[name]
                        ? classnames("form-control", styles.fieldError)
                        : "form-control"
                    }`}
                    value={values[name]}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete={autoComplete}
                  />
                ) : null)}
            </>
          );
        case "textPrefecture":
          return (
            <>
              {" "}
              {name === "prefecture_reside_other" &&
                (Array.isArray(prefectureValue) &&
                prefectureValue.includes("Others") ? (
                  <input
                    name={name}
                    id={name}
                    type={fieldType}
                    className={`${
                      errors[name]
                        ? classnames("form-control", styles.fieldError)
                        : "form-control"
                    }`}
                    value={values[name]}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete={autoComplete}
                  />
                ) : null)}
            </>
          );
        case "radio":
          const listOptionRadio =
            data &&
            data.map((it, index) => {
              const radioItemValue = propertyItem ? it[propertyItem] : it;
              const radioItemLabel = propertyLabel
                ? it[propertyLabel]
                : radioItemValue;
              const isChecked = values[name] === radioItemValue;
              return (
                <div
                  className={classnames(
                    "btn-group-toggle",
                    colClassName[index]
                  )}
                  key={`${name}_${index}`}
                >
                  <label
                    className={classnames(
                      "btn",
                      "w-100",
                      isChecked
                        ? styles.btnGenderActive
                        : styles.btnGenderUnActive
                    )}
                  >
                    <input
                      type={fieldType}
                      name={name}
                      value={radioItemValue}
                      defaultChecked={isChecked}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    <NewLineToBr>{radioItemLabel}</NewLineToBr>
                  </label>
                </div>
              );
            });
          return <div className="row">{listOptionRadio}</div>;
        case "animated_multi":
          return (
            <AnimatedMulti
              defaultValue={values[name]}
              options={data}
              name={name}
              id={name}
              onChange={(selectedValues) => setFieldValue(name, selectedValues)} // Update Formik state
              onBlur={() => handleBlur(name)} // Mark field as touched
            />
          );

        default:
          return <></>;
      }
    };
    return (
      <div className={classnames("form-group", styles.formMB, className)}>
        <div
          className={classnames(
            styles.textLabel,
            required ? styles.txtRequired : {},
            labelClassName ?? {}
          )}
        >
          <NewLineToBr>{label}</NewLineToBr>
        </div>
        {renderField()}
        {errors[name] && touched[name] && (
          <span className="text-danger">{errors[name]}</span>
        )}
        {textNote && <div className={styles.textNote}>{textNote}</div>}
      </div>
    );
  }

  // return <></>;
}

export default FieldInput;
