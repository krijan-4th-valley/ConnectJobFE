import classnames from "classnames";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import * as R from "ramda";
import React, { useContext, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import * as yup from "yup";
import FieldInput from "~/components/Fields/FieldInput";
import * as constant from "~/constant";
import FieldInputContext from "~/context/FieldInput";
import FilePickerContext from "~/context/FilePicker";
import ProfileContext from "~/context/Profile";
import UserContext from "~/context/UserContext";
import Checkbox from "../Fields/Checkbox";
import FormUploadFile from "../Profile/FormUploadFile";
import styles from "./ApplyForm.module.scss";
import {
  cvItems,
  engImpNotice,
  engMidImpNotice,
  engNotice,
  jpImpNotice,
  jpMidImpNotice,
  jpNotice,
  midNotice,
} from "./constant";

function ApplyForm({ isTalkSessionEvent, isMidCareer, isCasualEventNJob }) {
  const router = useRouter();
  const { attributes } = useContext(UserContext);
  const [checkboxChecked, setCheckboxChecked] = useState(false);
  const { formData, setStatus, setFormData, listOptionsMasterDb } =
    useContext(FilePickerContext);
  const [visibleModal, setVisibleModal] = useState(false);
  const [visibleModalUploaded, setVisibleModalUploaded] = useState(false);
  const valueContext = {
    setVisibleModal,
    visibleModal,
    setVisibleModalUploaded,
    visibleModalUploaded,
  };

  // To show Privacy Policy in METI Projects
  const { id, order_id } = router.query;
  const parsedId = parseInt(id);
  const parsedFairEventOrderId = parseInt(order_id);
  const showPrivacyPolicyId = new Set([
    6192, 6228, 6193, 6229, 6201, 6230, 6231, 6202, 6203, 6233,
  ]);
  const listField = useMemo(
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
        colClassName: "col-6",
        required: true,
      },
      {
        label: "Gender（性別）",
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
        label: "Nationality (国籍)",
        name: "nationality",
        type: "array_select",
        data: listOptionsMasterDb.nationality,
        propertyItem: "valueEN",
        required: true,
      },
      {
        label: "Residence country (居住国)",
        name: "residence_country",
        type: "array_select",
        data: listOptionsMasterDb.residence_country,
        propertyItem: "valueEN",
        required: true,
      },
      {
        label: "Mobile Phone（国番号・電話番号）",
        name: ["telephone_country_code", "telephone"],
        type: "multi_input",
        itemType: ["array_select", "text"],
        data: [listOptionsMasterDb.telephone_country_code],
        colClassName: ["col-5", "col-7"],
        required: true,
        propertyItem: "valueEN",
      },
      {
        label:
          "2ndary Email (University Email address)\nEメールアドレス2 (大学メールアドレス)",
        name: "email_2nd",
        type: "email",
        autoComplete: "email",
      },
      {
        label: "English Proficiency(英語レベル)",
        name: "english_level",
        type: "array_select",
        data: listOptionsMasterDb.english_level,
        propertyItem: "valueEN",
        required: true,
      },
      {
        label: "Japanese Proficiency(日本語レベル)",
        name: "japan_level",
        type: "array_select",
        data: listOptionsMasterDb.japan_level,
        propertyItem: "valueEN",
        required: true,
      },
      {
        label: "JLPT Certification Level(日本語能力試験)",
        name: "jlpt_level",
        type: "array_select",
        data: listOptionsMasterDb.jlpt_level,
        propertyItem: "valueEN",
        required: true,
      },
      {
        label: "School Country (学校所在国)",
        name: "school_country",
        type: "array_select",
        data: listOptionsMasterDb.school_country,
        propertyItem: "valueEN",
        required: true,
      },
      {
        label: "School Name(学校名)",
        name: "school",
        type: "array_select",
        data: listOptionsMasterDb.school,
        propertyItem: "valueEN",
        required: true,
      },
      {
        label: "",
        name: "school_other",
        type: "text",
        required: true,
      },
      {
        label: "Major (専攻)",
        name: "major",
        type: "array_select",
        data: listOptionsMasterDb.major,
        propertyItem: "valueEN",
        required: true,
      },
      {
        label: "(Expected) Graduation date (卒業年月/卒業見込み年月)",
        name: ["grad_year", "grad_month"],
        type: "column_array_select",
        data: [constant.graduationYear, constant.month],
        colClassName: "col-6",
        required: true,
      },
      {
        label: "Degree (学位)",
        name: "degree",
        type: "array_select",
        data: listOptionsMasterDb.degree,
        propertyItem: "valueEN",
        required: true,
      },
      {
        label: "Total year of working experience(就労経験年数)",
        name: "work_exp",
        type: "array_select",
        data: [...Array(41).keys()],
        propertyItem: "value",
      },
      {
        label: "Current Position(ポジション)",
        name: "experience_0_position",
        type: "text",
      },
      {
        label: "Desired work industry(希望業界)",
        name: "preferred_work_industry",
        type: "array_select",
        data: constant.desiredIndustry,
        propertyItem: "value",
      },
    ],
    [JSON.stringify(listOptionsMasterDb)]
  );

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
      residence_country: "",
      telephone_country_code: "",
      telephone: "",
      email_2nd: "",
      english_level: "",
      japan_level: "",
      jlpt_level: "",
      skills: "",
      school_country: "",
      school: "",
      school_other: "",
      major: "",
      grad_year: "",
      grad_month: "",
      degree: "",
      ...formData,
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
          ),
        middleName: yup
          .string()
          .matches(
            /^[a-zA-Z,.'-\s]+$/,
            "Middle name must match the following: ' A-Z a-z ,'.- '"
          ),
        lastName: yup
          .string()
          .required("Name is a required field")
          .matches(
            /^[a-zA-Z,.'-\s]+$/,
            "Last name must match the following: ' A-Z a-z ,'.- '"
          ),
        dob_year: yup.string().required("Birth year is a required field"),
        dob_month: yup.string().required("Birth month is a required field"),
        gender: yup.string(),
        nationality: yup.string().required("Nationality is a required field"),
        nationality_2: yup.string(),
        residence_country: yup
          .string()
          .required("Residence country is a required field"),
        telephone_country_code: yup
          .string()
          .required("Telephone is a required field"),
        telephone: yup
          .string()
          .matches(/^[0-9\s]+$/, "Telephone is number")
          .required("Telephone is a required field"),
        email_2nd: yup.string().email("email must be a valid email"),
        english_level: yup
          .string()
          .required("English proficiency is a required field"),
        japan_level: yup
          .string()
          .required("Japanese proficiency is a required field"),
        jlpt_level: yup
          .string()
          .required("JLPT certification level is a required field"),
        skills: yup.string(),
        school_country: yup
          .string()
          .required("School country is a required field"),
        school: yup.string().required("School is a required field"),
        school_other: yup
          .string()
          .matches(
            /^[0-9a-zA-Z()'&-.\s]+$/,
            "If school name is other, the field must match the following: ' 0-9 a-z A-Z ()'&.- '"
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
      }),
    []
  );

  const onSubmit = (dataInput) => {
    setFormData({
      ...formData,
      ...dataInput,
    });
    setStatus(2);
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
    values,
    dirty,
    isValid,
    errors,
  } = formik;

  const handleChange = () => {
    setCheckboxChecked(!checkboxChecked);
  };

  useEffect(() => {
    if (dirty === false && !R.isEmpty(attributes)) {
      setValues({ ...values, ...attributes, ...formData }, false);
    }
  }, [dirty, JSON.stringify(attributes)]);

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

  const categoryName = (it) => {
    // Place the first category name above the Name fields, the first "childFields"
    let cnt = 0;
    if (it.childFields && cnt === 0) {
      cnt++;
      return <h2 className={styles.categoryTopLabel}>General</h2>;
    } else if (it.label === "School Country (学校所在国)") {
      return <h2 className={styles.categoryLabel}>Education</h2>;
    } else if (
      it.label === "Total year of working experience(就労経験年数)" &&
      isMidCareer === true
    ) {
      return <h2 className={styles.categoryLabel}>Mid-career</h2>;
    }
  };

  // Hide header logo for METI-related jobs
  const showMetiPrivacyPolicy = () => {
    const privacyPolicyLink1 =
      "https://drive.google.com/file/d/1rAY6d0asbuUAMvDevfTEGNbyNfoCQtM_/view?usp=sharing";
    const privacyPolicyLink2 =
      "https://drive.google.com/file/d/1vTW8rp--w0kUcX2sheoLYxnSSP3CULn5/view?usp=sharing";

    const privacyPolicyLinks = {
      6203: privacyPolicyLink1,
      6233: privacyPolicyLink1,
      6192: privacyPolicyLink1,
      6228: privacyPolicyLink1,
      6202: privacyPolicyLink2,
      6231: privacyPolicyLink2,
      6193: privacyPolicyLink2,
      6229: privacyPolicyLink2,
      6201: privacyPolicyLink2,
      6230: privacyPolicyLink2,
    };

    const privacyPolicyLink = privacyPolicyLinks[parsedId] || null;

    if (
      showPrivacyPolicyId.has(parsedId) ||
      showPrivacyPolicyId.has(parsedFairEventOrderId)
    ) {
      return (
        <>
          <div
            className={classnames(
              "d-flex flex-row justify-content-center",
              styles.boxAgreeTerms
            )}
          >
            <Checkbox
              label=""
              name="agree_terms"
              style={styles.checkboxInput}
              onChange={handleChange}
            />
            <div className={styles.agreeTermsLabel}>
              <span>{"I agree to the "}</span>
              {privacyPolicyLink && (
                <a
                  className={styles.agreeTermsLabelLink}
                  target="_blank"
                  href={privacyPolicyLink}
                >
                  {"Privacy Policy."}
                </a>
              )}
            </div>
          </div>
        </>
      );
    }
    return null;
  };

  const renderContent = () => {
    return (
      <>
        <div className="container">
          <div className={styles.pageContent}>
            <FieldInputContext.Provider value={formik}>
              {listField.map((it, index) => (
                <React.Fragment key={index}>
                  {categoryName(it)}
                  <FieldInput {...it} key={`field_input_${index}`} />
                </React.Fragment>
              ))}
            </FieldInputContext.Provider>
            {!isTalkSessionEvent && !isCasualEventNJob ? (
              <>
                <>
                  <h2 className={styles.titleGroup}>{"CV upload"}</h2>
                  {isMidCareer ? (
                    <span>
                      {midNotice.split("\n").map((t, idx) => (
                        <span key={idx}>
                          {t}
                          <br />
                        </span>
                      ))}
                    </span>
                  ) : (
                    <span>
                      {engNotice.split("\n").map((t, idx) =>
                        idx === 0 ? (
                          <span key={idx} className={styles.textNote}>
                            {t}
                            <br />
                          </span>
                        ) : (
                          <span key={idx}>
                            {t}
                            <br />
                          </span>
                        )
                      )}
                      {jpNotice.split("\n").map((t, idx) =>
                        idx === 0 ? (
                          <span key={idx} className={styles.textNote}>
                            <br />
                            {t}
                            <br />
                          </span>
                        ) : (
                          <span key={idx}>
                            {t}
                            <br />
                          </span>
                        )
                      )}
                    </span>
                  )}
                </>
                <div className={styles.cvUploadSection}>
                  <div className={styles.uploadResume}>
                    <div className={styles.cvResume}>English CV</div>
                    <div>
                      <FormUploadFile item={cvItems[0]} />
                    </div>
                  </div>
                  <div className={styles.uploadResume}>
                    <div className={styles.cvResume}>Japanese CV</div>
                    <div>
                      <FormUploadFile item={cvItems[1]} />
                    </div>
                  </div>
                  {isMidCareer ? (
                    <div className={styles.uploadResume}>
                      <div className={styles.cvResume}>Japanese CV2</div>
                      <div>
                        <FormUploadFile item={cvItems[2]} />
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
                <>
                  <span className={styles.textNoteBig}>
                    {"Important note（重要事項）"}
                  </span>
                  {isMidCareer ? (
                    <span>
                      {engMidImpNotice.split("\n").map((t, idx) => (
                        <span key={idx}>
                          <span dangerouslySetInnerHTML={{ __html: t }} />
                          <br />
                        </span>
                      ))}
                      {jpMidImpNotice.split("\n").map((t, idx) => (
                        <span key={idx}>
                          <span dangerouslySetInnerHTML={{ __html: t }} />
                          <br />
                        </span>
                      ))}
                    </span>
                  ) : (
                    <span>
                      {engImpNotice.split("\n").map((t, idx) => (
                        <span key={idx}>
                          {t}
                          <br />
                        </span>
                      ))}
                      {jpImpNotice.split("\n").map((t, idx) => (
                        <span key={idx}>
                          {t}
                          <br />
                        </span>
                      ))}
                    </span>
                  )}
                </>
              </>
            ) : (
              ""
            )}
          </div>
        </div>
        {/* <ModalAlterSaved /> */}
        {/* <ModalAlterUploaded /> */}
      </>
    );
  };

  return (
    <>
      <div className={classnames(styles.jobFormWrapper)}>
        <div className="mb-5">
          <ProfileContext.Provider value={valueContext}>
            {renderContent()}
          </ProfileContext.Provider>
        </div>
        {showMetiPrivacyPolicy()}
        <div className="mb-5 container">
          <button
            type="submit"
            className={classnames("btn", styles.btnConfirm)}
            onClick={handleNext}
            disabled={
              showPrivacyPolicyId.has(parsedId) ||
              showPrivacyPolicyId.has(parsedFairEventOrderId)
                ? !checkboxChecked
                : ""
            }
          >
            {`Submit`}
          </button>
        </div>
      </div>
    </>
  );
}
export default ApplyForm;
