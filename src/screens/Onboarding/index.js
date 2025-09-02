import classnames from "classnames";
import Head from "next/head";
import { useEffect, useMemo, useState } from "react";
import Skeleton from "react-loading-skeleton";
import Step1 from "~/components/Onboarding/Step1";
import Step2 from "~/components/Onboarding/Step2";
import Step3 from "~/components/Onboarding/Step3";
import StepNew from "~/components/Onboarding/Step3Divide";
import Step4 from "~/components/Onboarding/Step4";
import OnboardingContext from "~/context/Onboarding";
import useListOptionsMasterDb from "~/hook/useListOptionsMasterDb";
import withAuth from "~/utils/withAuth";
import withLayout from "~/utils/withLayout";
import styles from "./Onboarding.module.scss";
import { useRouter } from "next/navigation";

function Page() {
  const [step, setStep] = useState(1);
  const [memberInfo, setMemberInfo] = useState({});
  const [id, setId] = useState(null);
  // const [loading, setLoading] = useState(true);
  const [dormant, setDormant] = useState(undefined);
  const router = useRouter();

  useEffect(async () => {
    const temp_status = localStorage.getItem("onboarding");
    if (temp_status === "true") {
      router.push("/");
    }
  }, []);

  useEffect(() => {
    setDormant(localStorage.getItem("dormant"));
  }, []);

  const listOptionsFieldsMasterDb = useMemo(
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
    listOptionsFieldsMasterDb
  );
  const contextValue = {
    step,
    setStep,
    memberInfo,
    setMemberInfo,
    listSelectOptionsMasterDb,
    id,
    setId,
  };

  const handleChangeStep1 = () => {
    setStep(1);
  };

  const handleChangeStep2 = () => {
    if (step === 3) {
      setStep(2);
    }
  };

  const handleChangeStepNew = () => {
    if (step === 4) {
      setStep(3);
    }
  };

  if (!listSelectOptionsMasterDb) return null;

  return (
    <>
      <OnboardingContext.Provider value={contextValue}>
        <Head>
          <title>Onboarding</title>
        </Head>
        <div className={classnames("container", styles.pageContent)}>
          {step < 5 && (
            <>
              <div className={classnames("text-center", styles.titleSignUp)}>
                Onboarding
                <p style={{ fontSize: "0.8rem" }}>
                  * You need to fill up the Onboarding form to Apply the
                  Events/Jobs.{" "}
                </p>
              </div>
              <br />
              <div
                className={classnames(
                  "d-flex justify-content-center",
                  styles.groupTab
                )}
              >
                <div
                  className={classnames(
                    styles.step,
                    styles.step1,
                    step === 1 ? styles.stepActive : {}
                  )}
                  onClick={handleChangeStep1}
                >
                  General
                </div>
                <div
                  className={classnames(
                    styles.step,
                    styles.step1,
                    step === 2 ? styles.stepActive : {}
                  )}
                  onClick={handleChangeStep2}
                >
                  Education
                </div>
                <div
                  className={classnames(
                    styles.step,
                    step === 3 ? styles.stepActive : {}
                  )}
                  onClick={handleChangeStepNew}
                >
                  Work Experiences
                </div>
                <div
                  className={classnames(
                    styles.step,
                    step === 4 ? styles.stepActive : {}
                  )}
                >
                  Job Preferences
                </div>
              </div>
            </>
          )}
          {loadingState ? (
            <Skeleton height={800} width="100%" />
          ) : (
            <>
              {step === 1 && <Step1 />}
              {step === 2 && <Step2 />}
              {step === 3 && <StepNew />}
              {step === 4 && <Step3 />}
              {step === 5 && <Step4 dormant={dormant === "true"} />}
            </>
          )}
        </div>
      </OnboardingContext.Provider>
    </>
  );
}

export default withAuth(
  withLayout(Page, "no_header", "no_profile"),
  true,
  false
);
