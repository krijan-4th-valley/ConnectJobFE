import classnames from "classnames";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import * as R from "ramda";
import React, { useContext, useEffect, useMemo, useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
import { toast } from "react-toastify";
import * as yup from "yup";
import FieldInput from "~/components/Fields/FieldInput";
import * as constant from "~/constant";
import FieldInputContext from "~/context/FieldInput";
import OnboardingContext from "~/context/Onboarding";
import { subcategoriesData } from "~/components/Fields/FieldInput";
import styles from "./Onboarding.module.scss";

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

function StepNew() {
  const router = useRouter();
  const { setStep, setMemberInfo, memberInfo, step } =
    useContext(OnboardingContext);

  // Initialize experiences based on memberInfo
  const [experiences, setExperiences] = useState(() => {
    const experienceKeys = Object.keys(memberInfo).filter((key) =>
      key.startsWith("experience_")
    );
    const experienceCount = new Set(
      experienceKeys.map((key) => key.match(/experience_(\d+)_/)[1])
    ).size;

    return experienceCount > 0
      ? Array.from({ length: experienceCount }, (_, index) => ({
          id: index + 1,
        }))
      : [{ id: 1 }];
  });

  const isMidCareer = router.query.selected === "midcareer";

  const _initialValues = useMemo(() => {
    const initialValues = {
      work_exp: "",
      number_companies_experience: "",
      ...memberInfo,
    };

    // Ensure occupation and subcategory fields are initialized
    experiences.forEach((_, index) => {
      initialValues[`experience_${index}_occupation`] =
        memberInfo[`experience_${index}_occupation`] || "";
      initialValues[`experience_${index}_occupation_sub_category`] =
        memberInfo[`experience_${index}_occupation_sub_category`] || "";
    });

    return initialValues;
  }, [memberInfo, experiences]);

  const schema = useMemo(() => {
    const baseSchema = {
      work_exp: yup.string(),
      number_companies_experience: yup.string(),
    };

    if (isMidCareer) {
      // Dynamically build the validation schema for experience fields
      const experienceFieldSchemas = Object.fromEntries(
        experiences.flatMap((_, index) => [
          [
            `experience_${index}_position`,
            index === 0
              ? yup
                  .string()
                  .required("Position of Work Experience 1 is required")
                  .max(
                    99,
                    "Position of Work Experience 1 must be at most 99 characters"
                  )
                  .test(
                    "no-japanese-characters",
                    "Position of Work Experience 1 must not contain Japanese characters",
                    (value) =>
                      !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
                  )
              : yup
                  .string()
                  .max(
                    99,
                    "Position of Work Experience must be at most 99 characters"
                  )
                  .test(
                    "no-japanese-characters",
                    "Position of Work Experience must not contain Japanese characters",
                    (value) =>
                      !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
                  ),
          ],
          [
            `experience_${index}_occupation`,
            index === 0
              ? yup
                  .string()
                  .required("Occupation for Work Experience 1 is required")
              : yup.string(),
          ],
          [
            `experience_${index}_occupation_sub_category`,
            index === 0
              ? yup.string().when(`experience_${index}_occupation`, {
                  is: (occupation) =>
                    occupation && subcategoriesData[occupation]?.length > 0,
                  then: yup
                    .string()
                    .required("Subcategory for Work Experience 1 is required"),
                })
              : yup.string(),
          ],
          [
            `experience_${index}_company_name`,
            index === 0
              ? yup
                  .string()
                  .required("Company Name of Work Experience 1 is required")
                  .max(
                    99,
                    "Company Name of Work Experience 1 must be at most 99 characters"
                  )
                  .test(
                    "no-japanese-characters",
                    "Company Name of Work Experience 1 must not contain Japanese characters",
                    (value) =>
                      !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
                  )
              : yup
                  .string()
                  .max(
                    99,
                    "Company Name of Work Experience must be at most 99 characters"
                  )
                  .test(
                    "no-japanese-characters",
                    "Company Name of Work Experience must not contain Japanese characters",
                    (value) =>
                      !/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(value)
                  ),
          ],
          [
            `experience_${index}_industry`,
            index === 0
              ? yup
                  .string()
                  .required("Industry for Work Experience 1 is required")
              : yup.string(),
          ],
          [
            `experience_${index}_year`,
            index === 0
              ? yup
                  .string()
                  .required(
                    "Year of Experience for Work Experience 1 is required"
                  )
              : yup.string(),
          ],
        ])
      );

      return yup.object({
        work_exp: yup
          .string()
          .required("Total year of working experience is required"),
        number_companies_experience: yup
          .string()
          .required("Number of companies with experience is required"),
        ...experienceFieldSchemas,
      });
    }

    return yup.object(baseSchema);
  }, [isMidCareer, experiences]);

  const onSubmit = (dataInput) => {
    console.log("dataInput", dataInput);
    const { desired_occupation, ...rest } = dataInput;

    const experienceFields = experiences.reduce((acc, _, index) => {
      const category = dataInput[`experience_${index}_occupation`];
      const subCategory =
        dataInput[`experience_${index}_occupation_sub_category`];
      return {
        ...acc,
        // Store raw occupation value
        [`experience_${index}_occupation`]: category || "",
        // Store raw subcategory value
        [`experience_${index}_occupation_sub_category`]: subCategory || "",
        // Store formatted occupation string in a separate field
        [`experience_${index}_occupation_formatted`]:
          category != null &&
          `Category: ${category}${subCategory ? `, Sub-Category: ${subCategory}` : ""}`,
      };
    }, {});

    const updatedDataInput = {
      ...rest,
      desired_occupation,
      ...experienceFields,
    };
    console.log("updatedDataInput", updatedDataInput);
    setMemberInfo({ ...memberInfo, ...updatedDataInput });
    window.scrollTo({ top: 0, behavior: "smooth" });
    setStep(4);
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

  const addExperience = () => {
    if (experiences.length < 3) {
      setExperiences((prev) => [...prev, { id: prev.length + 1 }]);
    } else {
      toast.error("You can add up to 3 experiences only.", {
        position: toast.POSITION.TOP_RIGHT,
      });
    }
  };

  const removeExperience = () => {
    if (experiences.length > 1) {
      setExperiences((prev) => prev.slice(0, -1));
    } else {
      toast.error("You must keep at least one experience.", {
        position: toast.POSITION.TOP_RIGHT,
      });
    }
  };

  return (
    <FieldInputContext.Provider value={formik}>
      <form onSubmit={handleNext} className={styles.formContent}>
        {/* Render top-level fields */}
        <FieldInput
          label="Total year of working experience (Full-time ONLY)"
          name="work_exp"
          type="array_select"
          data={[...Array(41).keys()]}
          propertyItem="value"
          className="col-12 col-md-7"
          required={isMidCareer}
          defaultValue={0}
        />
        {isMidCareer && (
          <FieldInput
            label="Number of companies with experience"
            name="number_companies_experience"
            type="array_select"
            data={[...Array(41).keys()]}
            propertyItem="value"
            className="col-12 col-md-7"
            required={isMidCareer}
            defaultValue={0}
          />
        )}

        {/* Render work experience sections */}
        {!isMidCareer && (
          <FieldInput
            label="Position"
            name="experience_0_position"
            type="text"
            className="col-12 col-md-7"
          />
        )}
        {isMidCareer &&
          experiences.map((experience, index) => (
            <React.Fragment key={`work_experience_${index}`}>
              <div
                style={{
                  color: "#eb510e",
                  fontWeight: "bold",
                  marginBottom: "10px",
                }}
              >
                {index === 0
                  ? `Work Experience ${index + 1} (Current Job)`
                  : `Work Experience ${index + 1}`}
              </div>
              <FieldInput
                label="Position"
                name={`experience_${index}_position`}
                type="text"
                className="col-12 col-md-7"
                required={isMidCareer && index === 0}
              />
              <FieldInput
                label="Occupation"
                name={`experience_${index}_occupation`}
                type="array_select"
                data={categories}
                propertyItem="value"
                className="col-12 col-md-7"
                required={isMidCareer && index === 0}
              />
              <FieldInput
                label="Company Name"
                name={`experience_${index}_company_name`}
                type="text"
                className="col-12 col-md-7"
                required={isMidCareer && index === 0}
              />
              <FieldInput
                label="Industry"
                name={`experience_${index}_industry`}
                type="array_select"
                data={constant.desiredIndustry}
                propertyItem="value"
                className="col-12 col-md-7"
                required={isMidCareer && index === 0}
              />
              <FieldInput
                label="Experienced year"
                name={`experience_${index}_year`}
                type="array_select"
                data={[...Array(41).keys()]}
                propertyItem="value"
                className="col-12 col-md-7"
                required={isMidCareer && index === 0}
              />
            </React.Fragment>
          ))}

        {/* Add/Hide Experience Buttons */}
        <div>
          {isMidCareer && experiences.length < 3 && (
            <button
              type="button"
              className={classnames("btn", styles.addMoreBtn)}
              onClick={addExperience}
            >
              Add Experience <FaPlus />
            </button>
          )}
          {isMidCareer && experiences.length > 1 && (
            <button
              type="button"
              className={classnames("btn", styles.addMoreBtn)}
              onClick={removeExperience}
            >
              Hide Experience <FaMinus />
            </button>
          )}
        </div>

        {/* Submit Button */}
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
            disabled={!isValid}
          >
            Next
          </button>
        </div>
      </form>
    </FieldInputContext.Provider>
  );
}

export default StepNew;
