import classnames from "classnames";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import styles from "./Onboarding.module.scss";
import Spinner from "react-bootstrap/Spinner";
import UserContext from "~/context/UserContext";
import OnboardingContext from "~/context/Onboarding";
import React, { useContext, useMemo, useState, useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa";

function Step4({ dormant }) {
  const { insertAttributes } = useContext(UserContext);
  const { memberInfo, setStep, id } = useContext(OnboardingContext);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const isMounted = React.useRef(true); // Track if component is mounted

  const handleEdit = () => {
    setStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await insertAttributes(id, memberInfo, dormant);
      toast.success("Thank you, Onboarding successfully completed!", {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });

      // Introduce a delay before redirection
      setTimeout(() => {
        router.push(router.query.ref ? { pathname: router.query.ref } : "/");
      }, 2000);
    } catch (error) {
      const errorMessage =
        error.errors?.length > 0
          ? error.errors[0].message
          : "An error occurred.";
      toast.error(errorMessage, {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });
    } finally {
      if (isMounted.current) setLoading(false); // Update loading state only if mounted
    }
  };

  useEffect(() => {
    isMounted.current = true; // Set to true when mounted
    return () => {
      isMounted.current = false; // Cleanup function sets it to false on unmount
    };
  }, []);

  const dataConfirm = useMemo(
    () => [
      { name: "General", value: "" },
      {
        name: "Name (お名前)",
        value: `${memberInfo?.firstName ?? ""} ${
          memberInfo?.middleName ?? ""
        } ${memberInfo?.lastName ?? ""}`,
      },
      {
        name: "Date of birth（誕生年月)",
        value: `${memberInfo?.dob_year ?? ""} ${memberInfo?.dob_month ?? ""}`,
      },
      { name: "Gender（性別）", value: memberInfo?.gender },
      { name: "Nationality (国籍)", value: memberInfo?.nationality },
      { name: "Nationality2 (if any)", value: memberInfo?.nationality_2 },
      {
        name: "Residence country（居住国）",
        value: memberInfo?.residence_country,
      },
      {
        name: "Mobile Phone（国番号・電話番号）",
        value: `${memberInfo?.telephone_country_code ?? ""}-${
          memberInfo?.telephone ?? ""
        }`,
      },
      {
        name: "2ndary Email（Eメールアドレス2）",
        value: memberInfo?.email_2nd,
      },
      {
        name: "English Proficiency（英語レベル）",
        value: memberInfo?.english_level,
      },
      {
        name: "Japanese Proficiency（日本語レベル）",
        value: memberInfo?.japan_level,
      },
      {
        name: "JLPT Certification Level（日本語能力試験）",
        value: memberInfo?.jlpt_level,
      },
      { name: "Where did you know Connect Job?", value: memberInfo?.sns },
      { name: "Education", value: "" },
      {
        name: "School Country (学校所在国)",
        value: memberInfo?.school_country,
      },
      {
        name: "School Name(学校名)",
        value:
          memberInfo?.school === "Others"
            ? memberInfo?.school_other
            : memberInfo?.school,
      },
      { name: "Major (専攻)", value: memberInfo?.major },
      {
        name: "(Expected) Graduation date (卒業年月/卒業見込み年月)",
        value: `${memberInfo?.grad_year} ${memberInfo?.grad_month}`,
      },
      { name: "Degree (学位)", value: memberInfo?.degree },
      { name: "Mid-career", value: "" },
      {
        name: "Total year of working experience(就労経験年数)",
        value: memberInfo?.work_exp,
      },
      {
        name: "Current Position(ポジション)",
        value: memberInfo?.experience_0_position,
      },
      {
        name: "Desired work industry(希望業界)",
        value: memberInfo?.preferred_work_industry,
      },
    ],
    [memberInfo]
  );

  const formatFormData = (name, value) => {
    if (
      name === "General" ||
      name === "Education" ||
      name === "Work Experiences" ||
      name === "Job Preferences"
    ) {
      return <h3 className={styles.categoryLabel}>{name}</h3>;
    }

    if (name === "Gender（性別）") {
      const genderList = { M: "Male", F: "Female", U: "Prefer not to say" };
      return (
        <>
          <div className={styles.textLabel}>{name}</div>
          <div className={styles.textValue}>{genderList[value]}</div>
        </>
      );
    }

    return (
      <>
        <div className={styles.textLabel}>{name}</div>
        <div className={styles.textValue}>{value}</div>
      </>
    );
  };

  return (
    <div className={styles.formContent}>
      <div className={styles.titleStep3}>
        {"Confirmation of the registered contents"}
      </div>
      <div className={classnames("text-center", styles.step3Content)}>
        {dataConfirm.map(({ name, value }, index) => (
          <React.Fragment key={`item_${index}`}>
            {formatFormData(name, value)}
          </React.Fragment>
        ))}
      </div>
      {loading ? (
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        <div className={styles.buttOnboarding}>
          {/* Back to Edit */}
          <button
            className={classnames("btn btn-primary", styles.btnNext)}
            onClick={handleEdit}
          >
            <FaArrowLeft className={styles.icon} />
            Edit
          </button>
          {/* Confirm */}
          <button
            className={classnames("btn btn-primary", styles.btnNext)}
            onClick={handleSubmit}
            disabled={loading}
          >
            Confirm
          </button>
        </div>
      )}
    </div>
  );
}

export default Step4;
