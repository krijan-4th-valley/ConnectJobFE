import classnames from "classnames";
import { useFormik } from "formik";
import { useRouter } from "next/navigation"; // Import useRouter from Next.js
import * as R from "ramda";
import { useContext, useEffect, useMemo, useState } from "react";
import Spinner from "react-bootstrap/Spinner";
import { FaArrowLeft, FaArrowRight, FaMinus } from "react-icons/fa";
import Skeleton from "react-loading-skeleton";
import { toast } from "react-toastify";
import * as yup from "yup";
import FieldInput from "~/components/Fields/FieldInput";
import * as constant from "~/constant";
import { useFieldInputStore, useProfileStore } from "~/store";
import useListOptionsMasterDb from "~/hook/useListOptionsMasterDb";
import { getFullName } from "~/utils/transferName";
import ConfirmationModal from "../ModalProfileSave";
import styles from "./styles.module.scss";
import { cleanArrayField } from "~/utils/util";

const categories = [
  "Sales",
  "Planning/Marketing",
  "Accounting/Management/Back Office",
  "Assistant/Administrative/Office Work",
  "Engineer/Technical (IT/Information Technology)",
  "Creative (Web Design related)",
  "Creative (Game/Multimedia related)",
  "Engineer/Technical (Electrical/Electronic/Mechanical/Semiconductor)",
  "Service (Human Resources/Retail/Medical)",
  "Professional (Finance/Real Estate/Consulting/Legal)",
  "Architectural Design/Civil Engineering/Plant",
  "Management/CxO",
];
function FormMemberData({
  attributes,
  updateAttributes,
  isMidCareer,
  isFormModal,
  setIsMidCareer,
  setShowFormModal,
}) {
  const router = useRouter(); // Initialize the router
  const { path } = router.query; // Get the query parameter
  const [activeTab, setActiveTab] = useState(path || "General"); // Set initial active tab based on the path
  const [showModal, setShowModal] = useState(false);
  const [workExperiences, setWorkExperiences] = useState([{ id: 1 }]); // Manage work experience dynamically
  const [isCandidateData, setisCandidateData] = useState(false); // Manage candidate data

  // Update activeTab based on path when the component mounts or path changes
  useEffect(() => {
    if (path) {
      setActiveTab(path.charAt(0).toUpperCase() + path.slice(1)); // Capitalize the first letter
    }
  }, [path]);

  const candidateFieldsMasterDb = useMemo(
    () =>
      [
        "PHONE_COUNTRY_CODE",
        "COUNTRY",
        "MAIN_BUSINESS_TYPE",
        "SCHOOL_COUNTRY",
        "SCHOOL",
        "SCHOOL_MAJOR",
        "DEGREE",
        "LANGUAGE_LEVEL",
        "PHNX_JP_EXAM_LIST",
        "JLPT_LEVEL",
        "POSITION",
        "EMPLOYMENT_TYPE",
        "PhNX_SKILL_TECH",
      ].toString(),
    []
  );

  const { loadingState, listSelectOptionsMasterDb } = useListOptionsMasterDb(
    candidateFieldsMasterDb
  );

  const [loading, setLoading] = useState(false);
  const { setVisibleModal } = useProfileStore();

  useEffect(() => {
    if (dirty === false && !R.isEmpty(attributes)) {
      setValues({ ...values, ...attributes }, false);
    }
  }, [dirty, JSON.stringify(attributes)]);

  const handleRemoveExperience = () => {
    setWorkExperiences((prev) => prev.slice(0, -1)); // Remove the last experience
  };

  // Automatically add experiences based on conditions
  useEffect(() => {
    if (attributes?.experience_1_position) {
      setWorkExperiences((prev) => {
        if (!prev.some((exp) => exp.id === 2)) {
          return [...prev, { id: 2 }];
        }
        return prev;
      });
    }
  }, [attributes?.experience_1_position]);

  useEffect(() => {
    if (attributes?.experience_2_position) {
      setWorkExperiences((prev) => {
        if (!prev.some((exp) => exp.id === 3)) {
          return [...prev, { id: 3 }];
        }
        return prev;
      });
    }
  }, [attributes?.experience_2_position]);

  // const isMidCareer = attributes?.mid_career_candidate === "1" ?? false;
  const fields = useMemo(() => {
    const dynamicWorkExperienceFields = workExperiences.map(
      (experience, index) => ({
        sectionTitle: isMidCareer
          ? index === 0
            ? `Work Experience ${index + 1} (Current Job)`
            : `Work Experience ${index + 1}`
          : "",
        type: "wrapper",
        className: "row",
        childFields: [
          isMidCareer && {
            label: "Position",
            name: `experience_${index}_position`,
            type: "text",
            className: "col-12 col-md-7",
            required: isMidCareer && index === 0,
          },
          isMidCareer && {
            label: "Occupation",
            name: `experience_${index}_occupation`,
            type: "array_select",
            data: categories,
            propertyItem: "value",
            className: "col-12 col-md-7",
            required: isMidCareer && index === 0,
          },
          isMidCareer && {
            label: "Company Name",
            name: `experience_${index}_company_name`,
            type: "text",
            className: "col-12 col-md-7",
            required: isMidCareer && index === 0,
          },
          isMidCareer && {
            label: "Industry",
            name: `experience_${index}_industry`,
            type: "array_select",
            data: constant.desiredIndustry,
            propertyItem: "value",
            required: isMidCareer && index === 0,
            className: "col-12 col-md-7",
          },
          isMidCareer && {
            label: "Experienced Year",
            name: `experience_${index}_year`,
            type: "array_select",
            data: [...Array(41).keys()],
            propertyItem: "valueEN",
            className: "col-12 col-md-7",
            required: isMidCareer && index === 0,
          },
        ].filter(Boolean),
      })
    );

    return {
      General: [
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
          label: "Gender",
          name: "gender",
          type: "radio",
          data: constant.gender,
          colClassName: [
            "col-6 col-md-3 mb-3",
            "col-6 col-md-3 mb-3",
            "col-12 col-md-3",
          ],
          propertyItem: "value",
          propertyLabel: "label",
        },
        {
          type: "wrapper",
          className: "row", // Ensures the fields align horizontally
          childFields: [
            {
              label: "Nationality1 (国籍)",
              name: "nationality",
              type: "array_select",
              data: listSelectOptionsMasterDb.nationality,
              propertyItem: "valueEN",
              required: true,
              className: "col-12 col-md-4", // Takes half of the row
            },
            {
              label: "Nationality2 (if any)",
              name: "nationality_2",
              type: "array_select",
              data: listSelectOptionsMasterDb.nationality_2,
              propertyItem: "valueEN",
              className: "col-12 col-md-4", // Takes half of the row
            },
            {
              label: "2ndary Email (Eメールアドレス2)",
              name: "email_2nd",
              type: "email",
              autoComplete: "email",
              className: "col-12 col-md-4",
            },
          ],
        },
        {
          label: "Mobile Phone（電話番号）",
          name: ["telephone_country_code", "telephone"],
          type: "multi_input",
          itemType: ["array_select", "text"],
          data: [listSelectOptionsMasterDb.telephone_country_code],
          colClassName: ["col-6 col-md-3", "col-6 col-md-3"],
          required: true,
          propertyItem: "valueEN",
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
              className: "col-12 col-md-4", // Half of the row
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
      Education: [
        {
          sectionTitle: "Education",
          type: "wrapper",
          className: "row", // You can use your preferred class for layout
          childFields: [
            {
              label: "School Country (学校所在国)",
              name: "school_country",
              type: "array_select",
              data: listSelectOptionsMasterDb.school_country,
              propertyItem: "valueEN",
              required: true,
              className: "col-12 col-md-12 col-lg-4", // Adjust the column size as needed
            },
            {
              label: "School Name(学校名)",
              name: "school",
              type: "array_select",
              data: listSelectOptionsMasterDb.school,
              propertyItem: "valueEN",
              required: true,
              className: "col-12 col-md-6 col-lg-4", // Adjust the column size as needed
            },
            {
              label: "",
              name: "school_other",
              type: "text",
              required: true,
              className: "col-12 col-md-6 col-lg-4", // Full width for the input field
            },
          ],
        },
        {
          type: "wrapper",
          className: "row",
          childFields: [
            {
              label: "Degree (学位)",
              name: "degree",
              type: "array_select",
              data: listSelectOptionsMasterDb.degree,
              propertyItem: "valueEN",
              required: true,
              className: "col-12 col-md-6",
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
          ],
        },
        {
          label: "(Expected) Graduation date (卒業年月/卒業見込み年月)",
          name: ["grad_year", "grad_month"],
          type: "column_array_select",
          data: [constant.graduationYear, constant.month],
          colClassName: "col-6 col-md-4",
          required: true,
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
              className: "col-12 col-md-4", // Half of the row
            },
            {
              label: "Japanese Proficiency(日本語レベル)",
              name: "japan_level",
              type: "array_select",
              data: listSelectOptionsMasterDb.japan_level,
              propertyItem: "valueEN",
              required: true,
              className: "col-12 col-md-4",
            },
            {
              label: "JLPT Certification Level(日本語能力試験)",
              name: "jlpt_level",
              type: "array_select",
              data: listSelectOptionsMasterDb.jlpt_level,
              propertyItem: "valueEN",
              required: true,
              className: "col-12 col-md-4", // Half of the row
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
              className: "col-12 col-md-6",
            },
          ],
        },
      ],
      Workexperience: [
        {
          type: "wrapper",
          className: "row",
          childFields: [
            {
              label: "Total year of working experience (Full-time ONLY)",
              name: "work_exp",
              type: "array_select",
              data: [...Array(41).keys()],
              propertyItem: "value",
              className: "col-12 col-md-7",
              required: isMidCareer,
            },
            isMidCareer && {
              label: "Number of companies with experience",
              name: "number_companies_experience",
              type: "array_select",
              data: [...Array(41).keys()],
              propertyItem: "value",
              className: "col-12 col-md-7",
              required: true,
            },
            !isMidCareer && {
              label: "Position (ポジション)",
              name: "experience_0_position",
              type: "text",
              className: "col-12 col-md-7",
            },
          ].filter(Boolean),
        },
        ...dynamicWorkExperienceFields,
        isMidCareer && {
          // Add and Hide Buttons in the same wrapper
          type: "wrapper",
          className: styles.buttonWrapper, // Add custom class for styling
          childFields: [
            {
              label:
                attributes?.experience_1_position ||
                attributes?.experience_2_position
                  ? "View More Experience"
                  : "Add More Experience",
              name: "add_more_experience",
              type: "button",
              onClick: () => {
                if (workExperiences.length < 3) {
                  setWorkExperiences((prev) => [
                    ...prev,
                    { id: prev.length + 1 },
                  ]);
                }
              },
              visible: workExperiences.length < 3,
            },
            isMidCareer && {
              label: (
                <div className={styles.hideExperienceWrapper}>
                  Hide Experience &nbsp;{" "}
                  <FaMinus className={styles.minusIcon} />
                </div>
              ),
              name: "hide_experience",
              type: "button",
              className: styles.hideExperienceBtn,
              onClick: () => handleRemoveExperience(), // Remove last experience
              visible: workExperiences.length > 1, // Show only if more than 1 experience
            },
          ].filter((field) => field.visible), // Filter out hidden fields
        },
      ],
      Jobpreferences: [
        {
          sectionTitle: isMidCareer ? "Job Preferences" : "",
          type: "wrapper",
          className: "row",
          childFields: [
            isMidCareer && {
              label: "Desired Occupation",
              name: "desired_occupation",
              type: "array_select",
              data: categories,
              propertyItem: "value",
              className: "col-12 col-md-12 col-lg-7",
              required: true,
            },
            {
              label: "Desired industry(希望業界)",
              name: "preferred_work_industry",
              type: "array_select",
              data: constant.desiredIndustry,
              propertyItem: "value",
              className: "col-12 col-md-6 col-lg-7",
            },

            isMidCareer && {
              label: "Desired work location",
              name: "desired_work_location",
              type: "array_select",
              data: constant.prefecture,
              propertyItem: "value",
              className: "col-12 col-md-6",
              required: true,
            },
            isMidCareer && {
              label: "Desired work style",
              name: "desired_work_style",
              type: "array_select",
              data: constant.desiredWorkStyle,
              propertyItem: "value",
              className: "col-12 col-md-6",
              required: true,
            },
            isMidCareer && {
              label: "Minimum desired annual income",
              name: "minimum_desired_income",
              type: "array_select",
              data: constant.salary,
              propertyItem: "value",
              className: "col-12 col-md-6",
              required: true,
            },
            isMidCareer && {
              label:
                "Current annual income (Monthly salary x 12 months + bonus)",
              name: "current_annual_income",
              type: "array_select",
              data: constant.salary,
              propertyItem: "value",
              className: "col-12 col-md-6",
              required: true,
            },
          ],
        },
        {
          sectionTitle: isMidCareer ? "Job Search Status" : "",
          type: "wrapper",
          className: "row",
          childFields: [
            isMidCareer && {
              label: "Job Search Status",
              name: "job_search_status",
              type: "array_select",
              data: constant.jobStatus,
              propertyItem: "value",
              className: "col-12 col-md-12 col-lg-7",
              required: true,
            },
            isMidCareer && {
              label: "Most important criteria when changing jobs",
              name: "most_important_criterion_changing_jobs",
              type: "array_select",
              data: constant.changingJobs,
              propertyItem: "value",
              className: "col-12 col-md-12 col-lg-7",
              required: true,
            },
            isMidCareer && {
              label: "The second most important criterion for changing jobs",
              name: "second_criterion_jobs_changing",
              type: "array_select",
              data: constant.changingJobs,
              propertyItem: "value",
              className: "col-12 col-md-12 col-lg-7",
              required: true,
            },

            isMidCareer && {
              label: "The third most important criterion when changing jobs",
              name: "third_criterion_jobs_changing",
              type: "array_select",
              data: constant.changingJobs,
              propertyItem: "value",
              className: "col-12 col-md-10 col-lg-7",
              required: true,
            },
            isMidCareer && {
              label: "Reasons for changing jobs",
              name: "reason_changing_jobs",
              type: "array_select",
              data: constant.jobChangeReason,
              propertyItem: "value",
              className: "col-12 col-md-10 col-lg-6",
              required: true,
            },
            isMidCareer && {
              label: "Desirability of finding a job in Japan",
              name: "desirability_finding_job_japan",
              type: "array_select",
              data: constant.desirabilityJob,
              propertyItem: "value",
              className: "col-12 col-md-10 col-lg-6",
              required: true,
            },
          ],
        },
        isMidCareer && {
          label: "Earliest possible start date",
          name: [
            "earliest_start_year",
            "earliest_start_month",
            "earliest_start_date",
          ],
          type: "column_array_select",
          data: [
            constant.startyear,
            constant.month,
            [...Array(31).keys()].map((i) => i + 1),
          ],
          colClassName: "col-4 col-md-2",
          required: true,
        },
      ],
    };
  }, [listSelectOptionsMasterDb, workExperiences, isMidCareer]);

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
      school_country: "",
      school: "",
      school_other: "",
      major: "",
      grad_year: "",
      grad_month: "",
      degree: "",
      work_exp: "",
      current_position: "",
      current_employment_type: "",
      experience_0_position: "",
      preferred_work_industry: "",
      number_companies_experience: "",
      current_company_name: "",
      current_occupation: "",
      current_industry: "",
      experienced_occupation: "",
      experienced_year: "",
      experienced_industry: "",
      experienced_occupation2: "",
      experienced_year2: "",
      experienced_industry2: "",
      second_criterion_jobs_changing: "",
      reason_changing_jobs: "",
      third_criterion_jobs_changing: "",
      desired_occupation: "",
      job_search_status: "",
      most_important_criterion_changing_jobs: "",
      desirability_finding_job_japan: "",
      desired_work_style: "",
      prefecture_reside: [],
      prefecture_reside_other: "",
      desired_work_location: "",
      github_link: "",
      linkedin_url: "",
      available_framework: [],
      available_framework_other: "",
      availabe_programming_language: [],
      availabe_programming_language_other: "",
      current_annual_income: "",
      minimum_desired_income: "",
      earliest_start_year: "",
      earliest_start_month: "",
      earliest_start_date: "",
      mid_career_candidate: isMidCareer ? "1" : "0",
    };
  }, []);

  const schema = useMemo(() => {
    const baseSchema = {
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
          then: yup.string().required("Other school name is a required field"),
        }),
      dob_year: yup.string().required("Birth year is required"),
      dob_month: yup.string().required("Birth month is required"),
      nationality: yup.string().required("Nationality is required"),
      residence_country: yup.string().required("Residence country is required"),
      telephone_country_code: yup
        .string()
        .required("Telephone country code is required"),
      telephone: yup
        .string()
        .matches(/^[0-9\s]+$/, "Telephone is number")
        .required("Telephone is a required field"),
      email_2nd: yup.string().email("email must be a valid email"),
      english_level: yup.string().required("English proficiency is required"),
      japan_level: yup.string().required("Japanese proficiency is required"),
      jlpt_level: yup.string().required("JLPT certification level is required"),
      school_country: yup.string().required("School country is required"),
      school: yup.string().required("School is required"),
      major: yup.string().required("Major is required"),
      grad_year: yup.string().required("Graduation year is required"),
      grad_month: yup.string().required("Graduation month is required"),
      degree: yup.string().required("Degree is required"),
    };

    const experienceSchema = {
      experience_0_position: yup
        .string()
        .required(
          "Work Experience Section: Position for Work Experience 1 is required"
        )
        .max(99, "Position must be at most 99 characters")
        .test(
          "no-japanese-characters",
          "Position must not contain Japanese characters",
          (value) => !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
        ),
      experience_0_occupation: yup
        .string()
        .required(
          "Work Experience Section: Occupation for Work Experience 1 is required"
        ),
      experience_0_company_name: yup
        .string()
        .required(
          "Work Experience Section: Company Name for Work Experience 1 is required"
        )
        .max(99, "Company Name must be at most 99 characters")
        .test(
          "no-japanese-characters",
          "Company Name must not contain Japanese characters",
          (value) => !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
        ),
      experience_0_industry: yup
        .string()
        .required(
          "Work Experience Section: Industry for Work Experience 1 is required"
        ),
      experience_0_year: yup
        .string()
        .required(
          "Work Experience Section: Year of Experience for Work Experience 1 is required"
        ),
      experience_1_position: yup
        .string()
        .max(99, "Position 1 must be at most 99 characters")
        .test(
          "no-japanese-characters",
          "Position 1 must not contain Japanese characters",
          (value) => !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
        ),
      experience_1_company_name: yup
        .string()
        .max(99, "Company Name 1 must be at most 99 characters")
        .test(
          "no-japanese-characters",
          "Company Name 1 must not contain Japanese characters",
          (value) => !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
        ),
      experience_2_position: yup
        .string()
        .max(99, "Position 2 must be at most 99 characters")
        .test(
          "no-japanese-characters",
          "Position 2 must not contain Japanese characters",
          (value) => !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
        ),
      experience_2_company_name: yup
        .string()
        .max(99, "Company Name 2 must be at most 99 characters")
        .test(
          "no-japanese-characters",
          "Company Name 2 must not contain Japanese characters",
          (value) => !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
        ),
    };

    if (isMidCareer) {
      return yup.object({
        ...baseSchema,
        ...experienceSchema,
        work_exp: yup
          .string()
          .required(
            "Work Experience Section: Total years of work experience is required"
          ),
        number_companies_experience: yup
          .string()
          .required(
            "Work Experience Section: Number of companies with experience is required"
          ),
        second_criterion_jobs_changing: yup
          .string()
          .required("Reason for job change criteria is required"),
        reason_changing_jobs: yup
          .string()
          .required("Reason for changing jobs is required"),
        third_criterion_jobs_changing: yup
          .string()
          .required("Third reason for job change is required"),
        desired_occupation: yup
          .string()
          .required("Desired occupation is required"),
        job_search_status: yup
          .string()
          .required("Job search status is required"),
        most_important_criterion_changing_jobs: yup
          .string()
          .required("Most important criterion for changing jobs is required"),
        desirability_finding_job_japan: yup
          .string()
          .required("Desirability of finding a job in Japan is required"),
        desired_work_style: yup
          .string()
          .required("Desired work style is required"),
        desired_work_location: yup
          .string()
          .required("Desired work location is required"),
        current_annual_income: yup
          .string()
          .required(
            "Current annual income (Monthly salary x 12 months + bonus) is required"
          ),
        minimum_desired_income: yup
          .string()
          .required("Minimum desired income is required"),
        earliest_start_year: yup
          .string()
          .required("Earliest start year is required"),
        earliest_start_month: yup
          .string()
          .required("Earliest start month is required"),
        earliest_start_date: yup
          .string()
          .required("Earliest start date is required"),
      });
    }

    return yup.object(baseSchema);
  }, [isMidCareer]);

  const onSubmit = async (dataInput) => {
    // Log the original dataInput
    console.log("dataInput", dataInput);

    // Clean the fields
    const cleanedPrefectureReside = cleanArrayField(
      dataInput.prefecture_reside
    );
    const cleanedAvailableFramework = cleanArrayField(
      dataInput.available_framework
    );
    const cleanedAvailableProgrammingLanguage = cleanArrayField(
      dataInput.availabe_programming_language
    );
    // Construct dynamic experience fields
    const experienceFields = workExperiences.map((_, index) => {
      const category = dataInput[`experience_${index}_occupation`];
      const subCategory =
        dataInput[`experience_${index}_occupation_sub_category`];
      return {
        [`experience_${index}_occupation_formatted`]:
          category != null &&
          `Category: ${category}${
            subCategory ? `, Sub-Category: ${subCategory}` : ""
          }`,
      };
    });

    // Merge experience fields into dataInput
    const formattedExperiences = Object.assign({}, ...experienceFields);

    // Function to construct occupation strings
    const formatOccupation = (occupation, subCategory) =>
      occupation != null &&
      `Category: ${occupation}, Sub-Category: ${subCategory}`;

    // Constructing the updated dataInput object
    const updatedDataInput = {
      ...dataInput,
      ...formattedExperiences, // Include formatted experience data
      desired_occupation: formatOccupation(
        dataInput.desired_occupation,
        dataInput.desired_occupation_sub_category
      ),

      mid_career_candidate: isMidCareer ? "1" : "0", // For category selection mid-career or junior/fresher
      prefecture_reside: cleanedPrefectureReside, // Use the cleaned prefecture_reside data
      available_framework: cleanedAvailableFramework, // Use the cleaned available_framework data
      availabe_programming_language: cleanedAvailableProgrammingLanguage, // Use the cleaned availabe_programming_language data
    };

    // Log the updated dataInput
    console.log("Updated dataInput", updatedDataInput);

    // Set loading state
    setLoading(true);

    try {
      const result = await updateAttributes({
        ...updatedDataInput,
        name: getFullName(dataInput.firstName, "", dataInput.lastName),
      });

      // Handle result
      if (result) {
        setVisibleModal(true);
      }
      // Only reload the page if isCandidateData is true
      if (isCandidateData) {
        window.location.reload(); // Refresh the page to fetch the submitted data
      }
    } catch (error) {
      if (error?.errors?.[0]) {
        toast.error(error.errors[0].message ?? "", {
          position: toast.POSITION.TOP_RIGHT,
          style: { marginTop: "40px" },
        });
      }
    } finally {
      setLoading(false); // Ensure loading state is reset
    }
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
    isValid,
    dirty,
    values,
    errors,
  } = formik;

  const handleSave = (e) => {
    e.preventDefault();
    validateForm();

    if (!isValid) {
      toast.error(R.head(R.values(errors)), {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });
      return;
    }

    // Open confirmation modal
    isFormModal ? setShowModal(true) : handleSubmit();
  };

  const handleConfirm = async () => {
    setShowModal(false); // Close the modal

    try {
      await handleSubmit(); // Wait for handleSubmit to complete
      setisCandidateData(true);
    } catch (error) {
      console.error("Submission failed:", error);
      // Display an error message to the user (e.g., using a toast or alert)
      toast.error("Failed to submit data. Please try again.", {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });
    }
  };

  const handleCancel = () => {
    setShowModal(false);
    setIsMidCareer(false);
    setShowFormModal(false);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    router.push(`?path=${tab.toLowerCase()}`); // Update the URL with the new path
  };

  const handleNext = () => {
    if (activeTab === "General") {
      handleTabChange("Education");
    } else if (activeTab === "Education") {
      handleTabChange("Workexperience");
    } else if (activeTab === "Workexperience") {
      handleTabChange("Jobpreferences");
    }
  };

  const handlePrev = () => {
    if (activeTab === "Jobpreferences") {
      handleTabChange("Workexperience");
    } else if (activeTab === "Workexperience") {
      handleTabChange("Education");
    } else if (activeTab === "Education") {
      handleTabChange("General");
    }
  };

  const getPrevTabName = () => {
    if (activeTab === "Jobpreferences") return "Work Experience";
    if (activeTab === "Workexperience") return "Education / Skill";
    if (activeTab === "Education") return "General";
    return null; // No previous tab for "General"
  };

  const getNextTabName = () => {
    if (activeTab === "General") return "Education / Skill";
    if (activeTab === "Education") return "Work Experience";
    if (activeTab === "Workexperience") return "Job Preferences";
    return null; // No next tab for "Job Preferences"
  };

  const { setFormik } = useFieldInputStore();

  useEffect(() => {
    setFormik(formik);
  }, [formik, setFormik]);

  return (
    <>
      {loadingState ? (
        <Skeleton height={800} width="100%" />
      ) : (
        <>
          <div className={styles.tabContainer}>
            <button
              className={classnames(styles.tabButton, {
                [styles.active]: activeTab === "General",
              })}
              onClick={() => handleTabChange("General")}
            >
              General
            </button>
            <button
              className={classnames(styles.tabButton, {
                [styles.active]: activeTab === "Education",
              })}
              onClick={() => handleTabChange("Education")}
            >
              Education / Skill
            </button>
            <button
              className={classnames(styles.tabButton, {
                [styles.active]: activeTab === "Workexperience",
              })}
              onClick={() => handleTabChange("Workexperience")}
            >
              Work Experience
            </button>
            <button
              className={classnames(styles.tabButton, {
                [styles.active]: activeTab === "Jobpreferences",
              })}
              onClick={() => handleTabChange("Jobpreferences")}
            >
              Job Preferences
            </button>
          </div>
          <form onSubmit={handleSave} className={styles.formContainer}>
            {Array.isArray(fields[activeTab]) &&
              fields[activeTab].map((section, sectionIndex) => (
                <div
                  key={`section_${sectionIndex}`}
                  className={styles.sectionWrapper}
                >
                  {/* Conditionally display section title */}
                  {(activeTab === "Education" ||
                    activeTab === "Workexperience" ||
                    activeTab === "Jobpreferences") &&
                    section.sectionTitle && (
                      <h5
                        className={styles.sectionTitle}
                        style={{
                          color: "#eb510e",
                          fontWeight: "bold",
                          marginBottom: "1rem",
                        }}
                      >
                        {section.sectionTitle}
                      </h5>
                    )}
                  <FieldInput
                    {...section}
                    key={`field_input_${sectionIndex}`}
                  />
                </div>
              ))}

            <div className={classnames(styles.groupBtnSave)}>
              {activeTab === "Jobpreferences" && loading ? (
                <button
                  type="submit"
                  className={classnames("btn", "btn-lg", styles.btnSave)}
                  disabled
                >
                  <Spinner animation="border" />
                </button>
              ) : activeTab === "Jobpreferences" ? (
                <button
                  type="submit"
                  className={classnames("btn", "btn-lg", styles.btnSave)}
                >
                  Save
                </button>
              ) : null}
            </div>
            <div className={styles.navigationButtons}>
              {/* Show Prev button only if there is a previous tab */}
              {activeTab !== "General" && (
                <div
                  onClick={handlePrev}
                  style={{
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <FaArrowLeft />
                  <span style={{ marginLeft: "8px" }}>{getPrevTabName()}</span>
                </div>
              )}

              {/* Add a spacer to push the Next button to the right */}
              <div style={{ flex: 1 }}></div>

              {/* Show Next button only if there is a next tab */}
              {activeTab !== "Jobpreferences" && (
                <div
                  onClick={handleNext}
                  style={{
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <span style={{ marginRight: "8px" }}>{getNextTabName()}</span>
                  <FaArrowRight />
                </div>
              )}
            </div>
          </form>
          {/* Confirmation Modal */}
          <ConfirmationModal
            show={showModal}
            onConfirm={handleConfirm}
            onCancel={handleCancel}
            title="Confirm Transition to Mid-Career"
            content="Are you certain you want to switch to Mid-Career?"
            note=" Note: Once saved, this action cannot be undone. You will need to
                    contact the support team."
          />
        </>
      )}
    </>
  );
}

export default FormMemberData;
