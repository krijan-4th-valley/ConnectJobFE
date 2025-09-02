import React, { useContext, useEffect, useMemo } from "react";
import classnames from "classnames";
import { useFormik } from "formik";
import * as yup from "yup";
import * as R from "ramda";
import { toast } from "react-toastify";
import styles from "./Onboarding.module.scss";
import OnboardingContext from "~/context/Onboarding";
import FieldInput from "~/components/Fields/FieldInput";
import FieldInputContext from "~/context/FieldInput";
import * as constant from "~/constant";
import { cleanArrayField, sectionName } from "~/utils/util";

function Step2() {
  const {
    setStep,
    setMemberInfo,
    memberInfo,
    step,
    listSelectOptionsMasterDb,
  } = useContext(OnboardingContext);

  const _initialValues = useMemo(() => {
    return {
      school_country: "",
      school: "",
      school_other: "",
      major: "",
      grad_year: "",
      grad_month: "",
      degree: "",
      english_level: "",
      japan_level: "",
      jlpt_level: "",
      available_framework: [],
      available_framework_other: "",
      availabe_programming_language: [],
      availabe_programming_language_other: "",
      github_link: "",
      ...memberInfo,
    };
  }, []);

  const schema = useMemo(
    () =>
      yup.object({
        school_country: yup
          .string()
          .required("School country is a required field"),
        school: yup.string().required("School is a required field"),
        github_link: yup
          .string()
          .max(100, "GitHub URL must be at most 100 characters")
          .test(
            "no-japanese-characters",
            "GitHub URL must not contain Japanese characters",
            (value) => !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
          ),

        school_other: yup
          .string()
          .matches(
            /^[0-9a-zA-Z()'&-.\s]+$/,
            "If school name is other, the field must match the following: ' 0-9 a-z A-Z ()'&.- '"
          )
          .max(99, "School Other must be at most 99 characters")
          .test(
            "no-japanese-characters",
            "School Other must not contain Japanese characters",
            (value) => !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
          )
          .when("school", {
            is: "Others",
            then: yup
              .string()
              .required("Other school name is a required field"),
          }),
        major: yup.string().required("Major is a required field"),
        grad_year: yup.string().required("Grad year is a required field"),
        grad_month: yup.string().required("Grad month is a required field"),
        degree: yup.string().required("Degree is a required field"),
        english_level: yup
          .string()
          .required("English proficiency is a required field"),
        japan_level: yup
          .string()
          .required("Japanese proficiency is a required field"),
        jlpt_level: yup
          .string()
          .required("JLPT certification level is a required field"),
      }),
    []
  );

  const onSubmit = (dataInput) => {
    // Clean the available_framework and availabe_programming_language fields
    const cleanedAvailableFramework = cleanArrayField(
      dataInput.available_framework
    );
    const cleanedAvailableProgrammingLanguage = cleanArrayField(
      dataInput.availabe_programming_language
    );
    // Update memberInfo with the cleaned fields
    setMemberInfo({
      ...memberInfo,
      ...dataInput,
      available_framework: cleanedAvailableFramework, // Use the cleaned available_framework data
      availabe_programming_language: cleanedAvailableProgrammingLanguage, // Use the cleaned availabe_programming_language data
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    setStep(3);
  };

  const formik = useFormik({
    initialValues: _initialValues,
    validationSchema: schema,
    onSubmit: onSubmit,
  });

  const { handleSubmit, validateForm, errors, isValid, values } = formik;

  const handleNext = (e) => {
    e.preventDefault();
    validateForm();
    if (!isValid) {
      toast.error(R.head(R.values(errors)), {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });
      return;
    }
    handleSubmit();
  };

  useEffect(() => {
    setMemberInfo({ ...memberInfo, ...values });
  }, [JSON.stringify(values)]);

  useEffect(() => {
    const listener = (event) => {
      if (event.code === "Enter" || event.code === "NumpadEnter") {
        console.log("Step 2... Enter key was pressed. Run your function.");
        if (step === 2) {
          handleNext(event);
        }
      }
    };
    document.addEventListener("keydown", listener);
    return () => {
      document.removeEventListener("keydown", listener);
    };
  }, [step]);

  const fields = useMemo(
    () => [
      {
        type: "wrapper",
        className: "row",
        childFields: [
          {
            label: "School Country (学校所在国)",
            name: "school_country",
            type: "array_select",
            data: listSelectOptionsMasterDb.school_country,
            propertyItem: "valueEN",
            required: true,
            className: "col-12 col-md-4",
          },
          {
            label: "School Name(学校名)",
            name: "school",
            type: "array_select",
            data: listSelectOptionsMasterDb.school,
            propertyItem: "valueEN",
            required: true,
            className: "col-12 col-md-4",
          },
          {
            label: "",
            name: "school_other",
            type: "text",
            required: true,
            className: "col-12 col-md-4",
          },
          {
            label: "Major (専攻)",
            name: "major",
            type: "array_select",
            data: listSelectOptionsMasterDb.major,
            propertyItem: "valueEN",
            required: true,
            className: "col-12 col-md-6",
          },

          {
            label: "Degree (学位)",
            name: "degree",
            type: "array_select",
            data: listSelectOptionsMasterDb.degree,
            propertyItem: "valueEN",
            required: true,
            className: "col-12 col-md-6",
          },
        ],
      },
      {
        label: "(Expected) Graduation date (卒業年月/卒業見込み年月)",
        name: ["grad_year", "grad_month"],
        type: "column_array_select",
        data: [constant.graduationYear, constant.month],
        colClassName: "col-6 col-md-3",
        required: true,
        //  className:"col-4"
      },
      {
        sectionTitle: "Language Level",
        type: "wrapper",
        className: "row", // Wrapper for JLPT Certification Level and Tech Skill
        childFields: [
          {
            label: "English Proficiency(英語レベル)",
            name: "english_level",
            type: "array_select",
            data: listSelectOptionsMasterDb.english_level,
            propertyItem: "valueEN",
            required: true,
            className: "col-12 col-md-7 col-lg-4", // Half of the row
          },
          {
            label: "Japanese Proficiency(日本語レベル)",
            name: "japan_level",
            type: "array_select",
            data: listSelectOptionsMasterDb.japan_level,
            propertyItem: "valueEN",
            required: true,
            className: "col-12 col-md-7 col-lg-4",
          },
          {
            label: "JLPT Certification Level(日本語能力試験)",
            name: "jlpt_level",
            type: "array_select",
            data: listSelectOptionsMasterDb.jlpt_level,
            propertyItem: "valueEN",
            required: true,
            className: "col-12 col-md-7 col-lg-4", // Half of the row
          },
        ],
      },
      {
        sectionTitle: "Other Skills",
        sectionCaption:
          "If you have engineering skills / experiences, please select available programming languages and frameworks.",
        type: "wrapper",
        className: "row", // Wrapper for JLPT Certification Level and Tech Skill
        childFields: [
          {
            label: "Available programming languages",
            name: "availabe_programming_language",
            type: "animated_multi",
            data: constant.skill,
            propertyItem: "value",
            className: "col-12 col-md-12 col-lg-6",
          },
          {
            label: "",
            name: "availabe_programming_language_other",
            type: "text1",
            // required: true,
          },

          {
            label: "Available frameworks",
            name: "available_framework",
            type: "animated_multi",
            data: constant.framework,
            propertyItem: "value",
            className: "col-12 col-md-12 col-lg-6",
          },
          {
            label: "",
            name: "available_framework_other",
            type: "text2",
            // required: true,
          },
          {
            label: "Github link",
            name: "github_link",
            type: "text",
            className: "col-12 col-md-7",
          },
        ],
      },
    ],
    [JSON.stringify(listSelectOptionsMasterDb)]
  );

  return (
    <FieldInputContext.Provider value={formik}>
      <form onSubmit={handleNext} className={styles.formContent}>
        <div className={styles.notice}>
          If you are in school,{" "}
          <span className="font-weight-bold">Present</span> education
        </div>
        <div className={styles.notice}>
          If you have graduated,{" "}
          <span className="font-weight-bold">Latest</span> education
        </div>
        <br />
        <br />
        {fields.map((it, index) => (
          <React.Fragment key={index}>
            {sectionName(it)}
            <FieldInput {...it} key={`field_input_${index}`} />
          </React.Fragment>
        ))}
        <div className={styles.buttOnboarding}>
          <button
            type="button"
            className={classnames("btn btn-primary", styles.btnNext)}
            onClick={() => setStep(step - 1)}
          >
            Previous
          </button>
          <button
            type="submit"
            className={classnames("btn btn-primary", styles.btnNext)}
            // onClick={handleNext}
            disabled={!isValid}
          >
            {"Next"}
          </button>
        </div>
      </form>
    </FieldInputContext.Provider>
  );
}

export default Step2;
