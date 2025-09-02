import React, { useContext, useEffect, useMemo, useState } from "react";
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
import { useRouter } from "next/navigation";
import { sectionName } from "~/utils/util";
import UserContext from "~/context/UserContext";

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

function Step3() {
  const { getId } = useContext(UserContext);
  const router = useRouter(); // Access router
  const [loading, setLoading] = useState(false);
  const {
    setStep,
    setMemberInfo,
    memberInfo,
    step,
    listSelectOptionsMasterDb,
    setId,
  } = useContext(OnboardingContext);
  // Check if the query contains "mid-career"
  const isMidCareer = router.query.selected === "midcareer";
  // localStorage.setItem("IsMidCareerStudentFillingOnboardingForm", isMidCareer);
  console.log("isMidCareer", isMidCareer);

  const _initialValues = useMemo(() => {
    return {
      current_employment_type: "",
      experience_0_position: "",
      preferred_work_industry: "",
      second_criterion_jobs_changing: "",
      reason_changing_jobs: "",
      third_criterion_jobs_changing: "",
      desired_occupation: "",
      job_search_status: "",
      most_important_criterion_changing_jobs: "",
      desirability_finding_job_japan: "",
      desired_work_style: "",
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
      ...memberInfo,
    };
  }, []);

  const schema = useMemo(() => {
    if (!isMidCareer) return null; // Return null or undefined if not mid-career

    return yup.object({
      current_employment_type: yup.string(),
      second_criterion_jobs_changing: yup.string().required("Required Field"),
      reason_changing_jobs: yup.string().required("Required Field"),
      third_criterion_jobs_changing: yup.string().required("Required Field"),
      desired_occupation: yup.string().required("Required Field"),
      job_search_status: yup.string().required("Required Field"),
      most_important_criterion_changing_jobs: yup
        .string()
        .required("Required Field"),
      desirability_finding_job_japan: yup.string().required("Required Field"),
      desired_work_style: yup.string().required("Required Field"),
      desired_work_location: yup.string().required("Required Field"),
      current_annual_income: yup.string().required("Required Field"),
      minimum_desired_income: yup.string().required("Required Field"),
      earliest_start_year: yup.string().required("Required Field"),
      earliest_start_month: yup.string().required("Required Field"),
      earliest_start_date: yup.string().required("Required Field"),
    });
  }, [isMidCareer]);

  const onSubmit = (dataInput) => {
    console.log("dataInput", dataInput);
    const {
      availabe_programming_language,
      availabe_programming_language_other,
      available_framework,
      available_framework_other,
      experienced_occupation2,
      experienced_occupation2_sub_category,
      desired_occupation,
      desired_occupation_sub_category,
      ...rest
    } = dataInput;

    // Helper function to handle "Others" selection
    const appendOthersValue = (items, otherValue) =>
      items.map((item) => (item === "Others" ? `Others: ${otherValue}` : item));

    // Update programming languages and frameworks
    const updatedDataInput = {
      ...rest,
      mid_career_candidate: isMidCareer ? "1" : "0",
      availabe_programming_language: appendOthersValue(
        availabe_programming_language,
        availabe_programming_language_other
      ),
      available_framework: appendOthersValue(
        available_framework,
        available_framework_other
      ),
      experienced_occupation2:
        experienced_occupation2 != null &&
        `Category: ${experienced_occupation2}, Sub-Category: ${experienced_occupation2_sub_category}`,
      desired_occupation:
        desired_occupation != null &&
        ` Category: ${desired_occupation}, Sub-Category: ${desired_occupation_sub_category}`,
    };

    setMemberInfo({ ...memberInfo, ...updatedDataInput });

    // Smooth scroll and proceed to next step
    window.scrollTo({ top: 0, behavior: "smooth" });
    setStep(5);
  };

  const formik = useFormik({
    initialValues: _initialValues,
    validationSchema: schema,
    onSubmit: onSubmit,
  });

  const { handleSubmit, validateForm, errors, isValid, values } = formik;

  // const handleNext = (e) => {
  //   e.preventDefault();
  //   validateForm();
  //   if (!isValid) {
  //     toast.error(R.head(R.values(errors)), {
  //       position: toast.POSITION.TOP_RIGHT,
  //       style: { marginTop: "40px" },
  //     });
  //     return;
  //   }
  //   handleSubmit();
  // };
  const handleNext = async (e) => {
    e.preventDefault();

    // Validate the form
    await validateForm();

    // Check if the form is valid
    if (!isValid) {
      toast.error(R.head(R.values(errors)), {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });
      return;
    }

    try {
      setLoading(true);
      // Fetch the candidate ID
      const candidateId = await getId();
      console.log("Fetched candidate ID:", candidateId);

      // Set the ID in the context
      setId(candidateId);

      // Proceed with form submission and pass the ID
      handleSubmit();
    } catch (err) {
      setLoading(false);
      console.error("Error fetching candidate ID:", err);
      toast.error("Failed to fetch candidate ID. Please try again.", {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });
    }
    setLoading(false);
  };

  useEffect(() => {
    setMemberInfo({ ...memberInfo, ...values });
  }, [JSON.stringify(values)]);

  useEffect(() => {
    const listener = (event) => {
      if (event.code === "Enter" || event.code === "NumpadEnter") {
        console.log("Step 3... Enter key was pressed. Run your function.");
        if (step === 4) {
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
    () =>
      [
        {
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
      ].filter(Boolean),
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
            disabled={!isValid || loading}
          >
            {"Submit"}
          </button>
        </div>
      </form>
    </FieldInputContext.Provider>
  );
}

export default Step3;
