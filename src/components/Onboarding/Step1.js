import React, { useContext, useEffect, useMemo } from "react";
import classnames from "classnames";
import { useFormik } from "formik";
import * as yup from "yup";
import * as R from "ramda";
import { toast } from "react-toastify";
import cookies from "js-cookie";
import styles from "./Onboarding.module.scss";
import OnboardingContext from "~/context/Onboarding";
import FieldInput from "~/components/Fields/FieldInput";
import FieldInputContext from "~/context/FieldInput";
import * as constant from "~/constant";
import UserContext from "~/context/UserContext";
import { getFullName } from "~/utils/transferName";
import { cleanArrayField, sectionName } from "~/utils/util";

function Step1() {
  const {
    setStep,
    setMemberInfo,
    memberInfo,
    step,
    listSelectOptionsMasterDb,
  } = useContext(OnboardingContext);
  const { attributes } = useContext(UserContext);

  const _initialValues = useMemo(() => {
    return {
      firstName: "",
      middleName: "",
      lastName: "",
      dob_year: "",
      dob_month: "",
      gender: "M",
      nationality: "",
      nationality_2: "",
      email_2nd: "",
      telephone_country_code: "",
      telephone: "",
      residence_country: "",
      sns: "",
      prefecture_reside: [],
      prefecture_reside_other: "",
      linkedin_url: "",
      ...memberInfo,
    };
  }, []);

  const schema = useMemo(
    () =>
      yup.object({
        firstName: yup
          .string()
          .required("Name is a required field")
          .matches(
            /^[a-zA-Z,.'-\s]+$/,
            "First Name must match the following: ' A-Z a-z ,'.- '"
          )
          .max(99, "First Name must be at most 99 characters")
          .test(
            "no-japanese-characters",
            "First Name must not contain Japanese characters",
            (value) => !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
          ),
        middleName: yup
          .string()
          .matches(
            /^[a-zA-Z,.'-\s]+$/,
            "Middle name must match the following: ' A-Z a-z ,'.- '"
          )
          .max(99, "Middle Name must be at most 99 characters")
          .test(
            "no-japanese-characters",
            "Middle Name must not contain Japanese characters",
            (value) => !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
          ),
        lastName: yup
          .string()
          .required("Name is a required field")
          .matches(
            /^[a-zA-Z,.'-\s]+$/,
            "Last name must match the following: ' A-Z a-z ,'.- '"
          )
          .max(99, "Last Name must be at most 99 characters")
          .test(
            "no-japanese-characters",
            "Last Name must not contain Japanese characters",
            (value) => !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
          ),

        linkedin_url: yup
          .string()
          .max(100, "LinkedIn URL must be at most 100 characters")
          .test(
            "no-japanese-characters",
            "LinkedIn URL must not contain Japanese characters",
            (value) => !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
          ),
        dob_year: yup.string().required("Birth year is a required field"),
        dob_month: yup.string().required("Birth month is a required field"),
        gender: yup.string(),
        nationality: yup.string().required("Nationality is a required field"),
        nationality_2: yup.string(),
        residence_country: yup
          .string()
          .required("Residence country is a required field"),
        sns: yup.string().required("This is a required field"),
        telephone_country_code: yup
          .string()
          .required("Telephone is a required field"),
        telephone: yup
          .string()
          .matches(/^[0-9\s]+$/, "Telephone is number")
          .required("Telephone is a required field"),
        email_2nd: yup.string().email("Email must be a valid email"),
      }),
    []
  );

  const onSubmit = (dataInput) => {
    // Clean the prefecture_reside field
    const cleanedPrefectureReside = cleanArrayField(
      dataInput.prefecture_reside
    );
    setMemberInfo({
      ...memberInfo,
      ...dataInput,
      name: getFullName(dataInput.firstName, "", dataInput.lastName),
      prefecture_reside: cleanedPrefectureReside, // Use the cleaned prefecture_reside data
    });
    setStep(2);
    cookies.set("email", dataInput.email, { expires: 1 });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formik = useFormik({
    initialValues: _initialValues,
    validationSchema: schema,
    onSubmit: onSubmit,
  });

  const {
    handleSubmit,
    validateForm,
    setValues,
    dirty,
    isValid,
    errors,
    values,
  } = formik;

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
    if (dirty === false && !R.isEmpty(attributes)) {
      setValues({ ...values, ...attributes, ...memberInfo }, false);
    }
  }, [dirty, JSON.stringify(attributes)]);

  useEffect(() => {
    const listener = (event) => {
      if (event.code === "Enter" || event.code === "NumpadEnter") {
        console.log("Step 1... Enter key was pressed. Run your function.");
        if (step === 1) {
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
            label: "Name (お名前) \n First Name",
            name: "firstName",
            type: "text",
            autoComplete: "given-name",
            required: true,
            className: "col-12 col-sm-4",
            labelClassName: styles.nameLabel,
          },
          {
            label: "Middle Name",
            name: "middleName",
            type: "text",
            autoComplete: "additional-name",
            required: false,
            className: "col-12 col-sm-4",
            labelClassName: styles.nameLabel,
          },
          {
            label: "Last Name",
            name: "lastName",
            type: "text",
            autoComplete: "family-name",
            required: true,
            className: "col-12 col-sm-4",
            labelClassName: styles.nameLabel,
          },
        ],
      },
      {
        label: "Date of birth (誕生年月)",
        name: ["dob_year", "dob_month"],
        type: "column_array_select",
        data: [constant.year, constant.month],
        colClassName: "col-6 col-md-3",
        required: true,
      },
      {
        label: "Gender",
        name: "gender",
        type: "radio",
        data: constant.gender,
        colClassName: [
          "col-6 col-md-4 mb-3",
          "col-6 col-md-4 mb-3",
          "col-12 col-md-4",
        ],
        propertyItem: "value",
        propertyLabel: "label",
      },
      {
        type: "wrapper",
        className: "row",
        childFields: [
          {
            label: "Nationality (国籍)",
            name: "nationality",
            type: "array_select",
            data: listSelectOptionsMasterDb.nationality,
            propertyItem: "valueEN",
            required: true,
            className: "col-12 col-md-6",
          },
          {
            label: "Nationality2 (if any)",
            name: "nationality_2",
            type: "array_select",
            data: listSelectOptionsMasterDb.nationality_2,
            propertyItem: "valueEN",
            className: "col-12 col-md-6",
          },
        ],
      },
      {
        type: "wrapper",
        className: "row",
        childFields: [
          {
            label: "Where did you know Connect Job?",
            name: "sns",
            type: "array_select",
            data: constant.sns,
            propertyItem: "valueEN",
            required: true,
            className: "col-12 col-lg-6",
          },
        ],
      },
      {
        label: "Mobile Phone（国番号・電話番号）",
        name: ["telephone_country_code", "telephone"],
        type: "multi_input",
        itemType: ["array_select", "text"],
        data: [listSelectOptionsMasterDb.telephone_country_code],
        colClassName: ["col-6 col-md-3", "col-6 col-md-3"],
        required: true,
        propertyItem: "valueEN",
      },
      {
        label:
          "2ndary Email (University Email address)\nEメールアドレス2 (大学メールアドレス)",
        name: "email_2nd",
        type: "email",
        autoComplete: "email",
        // colClassName: "col-12 col-md-4",
      },
      {
        type: "wrapper",
        className: "row", // Wrapper for Residence Country and English Proficiency
        childFields: [
          {
            label: "Residence country (居住国)",
            name: "residence_country",
            type: "array_select",
            data: listSelectOptionsMasterDb.residence_country,
            propertyItem: "valueEN",
            required: true,
            className: "col-12 col-md-6 col-lg-4", // Half of the row
          },
          {
            label:
              "If you are a resident of Japan, the prefecture in which you reside",
            name: "prefecture_reside",
            type: "animated_multi",
            data: constant.prefecture,
            propertyItem: "value",
            className: "col-12 col-md-9",
          },
          {
            label: "",
            name: "prefecture_reside_other",
            type: "textPrefecture",
          },
          {
            label: "LinkedIn URL",
            name: "linkedin_url",
            type: "text",
            className: "col-12 col-md-4",
          },
        ],
      },
    ],
    [JSON.stringify(listSelectOptionsMasterDb)]
  );

  return (
    <FieldInputContext.Provider value={formik}>
      <form onSubmit={handleNext} className={styles.formContent}>
        {fields.map((it, index) => (
          <React.Fragment key={index}>
            {sectionName(it)}
            <FieldInput {...it} key={`field_input_${index}`} />
          </React.Fragment>
        ))}
        <div className={styles.buttOnboarding}>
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

export default Step1;
