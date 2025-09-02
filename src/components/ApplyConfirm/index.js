import classnames from "classnames";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import Spinner from "react-bootstrap/Spinner";
import { toast } from "react-toastify";
import FilePickerContext from "~/context/FilePicker";
import UserContext from "~/context/UserContext";
import useListJobSubmission from "~/hook/useListJobSubmission";
import { getListEntityFiles } from "~/services/getdata";
import { createJobSubmission } from "~/services/postData";
import styles from "./ApplyConfirm.module.scss";

function ApplyConfirm({ isTalkSessionEvent, isMidCareer, isCasualEventNJob }) {
  const { attributes, updateAttributes } = useContext(UserContext);
  const router = useRouter();
  const { id } = router.query;
  const { order_id } = router.query;
  const { setStatus, formData } = useContext(FilePickerContext);
  const [engNameCV, setEngNameCV] = useState();
  const [jpnNameCV, setJpnNameCV] = useState();
  const [jpnNameCV2, setJpnNameCV2] = useState();
  const [disabled, setDisabled] = useState(true);

  const { loading, listJobSubmission } = useListJobSubmission(
    `jobOrder='${id}' AND candidate=${attributes.id}`,
    "candidate",
    100,
    true
  );

  useEffect(() => {
    // ENG file
    let getFileEng = getListEntityFiles({
      entityId: attributes.id,
      entityType: "Candidate",
      fileType: "EN Resume",
    });
    getFileEng.then((cvEng) => {
      if (cvEng["name"].toString() !== "") {
        setEngNameCV(cvEng["name"].toString());
      }
    });
    //JPN file
    let getFileJpn = getListEntityFiles({
      entityId: attributes.id,
      entityType: "Candidate",
      fileType: "JP Resume",
    });
    getFileJpn.then((cvJpn) => {
      if (cvJpn["name"].toString() !== "") {
        setJpnNameCV(cvJpn["name"].toString());
      }
    });
    //ZH file
    let getFileJpn2 = getListEntityFiles({
      entityId: attributes.id,
      entityType: "Candidate",
      fileType: "ZH Resume",
    });
    getFileJpn2.then((cvJpn2) => {
      if (cvJpn2["name"].toString() !== "") {
        setJpnNameCV2(cvJpn2["name"].toString());
      }
    });
    // Disable button or not
    if (loading === false && listJobSubmission.length === 0) {
      setDisabled(false);
    } else {
      setDisabled(true);
    }
  }, [attributes, listJobSubmission, loading]);

  // let work_exp = formData.formData.work_exp;
  // let work_expText = `${work_exp} years`;
  // try {
  //   work_exp = parseInt(work_exp, 10);
  //   if (work_exp === 1) {
  //     work_expText = `${work_exp} year`;
  //   } else if (!work_exp) {
  //     work_expText = "None";
  //   }
  // } catch (err) {}
  const formatData = [
    // Category 1: General
    {
      title: "General",
      content: "",
    },
    {
      title: "Name (お名前)",
      content: `${formData.firstName ?? ""} ${formData.middleName + " " ?? ""}${
        formData.lastName ?? ""
      }`,
    },
    {
      title: "Date of birth (誕生年月)",
      content: `${formData.dob_year ?? ""} ${formData.dob_month ?? ""}`,
    },
    {
      title: "Gender（性別）",
      content: formData.gender,
    },
    {
      title: "Nationality (国籍)",
      content: formData.nationality ?? "",
    },
    {
      title: "Residence country (居住国)",
      content: formData.residence_country ?? "",
    },
    {
      title: "Mobile Phone（国番号・電話番号）",
      content: `${formData.telephone_country_code ?? ""}-${
        formData.telephone ?? ""
      }`,
    },
    {
      title: "2ndary Email（Eメールアドレス2）",
      content: formData.email_2nd,
    },
    {
      title: "English Proficiency(英語レベル)",
      content: formData.english_level ?? "",
    },
    {
      title: "Japanese Proficiency(日本語レベル)",
      content: formData.japan_level ?? "",
    },
    {
      title: "JLPT Certification Level(日本語能力試験)",
      content: formData.jlpt_level ?? "",
    },
    // {
    //   title: "Tech skill you are most confident in（一番自信のある技術スキル）",
    //   content: formData.skills ?? "",
    // },

    // Category 2: Education
    {
      title: "Education",
      content: "",
    },
    {
      title: "School Country (学校所在国)",
      content: formData.school_country ?? "",
    },
    {
      title: "School Name(学校名)",
      content: formData.school ?? "",
    },
    {
      title: "School Name Other(学校名)",
      content: formData.school_other ?? "",
    },
    {
      title: "Major (専攻)",
      content: formData.major ?? "",
    },
    {
      title: "Graduate (卒業年月)",
      content: `${formData.grad_year ?? ""} ${formData.grad_month ?? ""}`,
    },
    {
      title: "Degree (学位)",
      content: formData.degree ?? "",
    },
  ];

  const [isLoading, setIsLoading] = useState(false);

  const handleCreateSubmission = async () => {
    setIsLoading(true);
    try {
      const submissionData = {
        candidate: { id: attributes.id },
        jobOrder: { id },
        status: "Submission",
      };

      const submissionPromises = [];

      if (order_id) {
        const orderIds = order_id.split(",");
        submissionPromises.push(
          ...orderIds.map((orderId) =>
            createJobSubmission(
              JSON.stringify({ ...submissionData, jobOrder: { id: orderId } })
            )
          )
        );
      } else {
        submissionPromises.push(
          createJobSubmission(JSON.stringify(submissionData))
        );
      }

      submissionPromises.push(updateAttributes(formData));

      await Promise.all(submissionPromises);

      // Display a success message in a toast
      // <Toast message="Applied Successfully" type="success" />;
      toast.success("Applied successfully", {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });

      // Determine the redirect URL based on the existence of isTalkSessionEvent
      const redirectUrl = isTalkSessionEvent
        ? "http://ezoo.jp/ds5/A011897FVC0423122308"
        : `/job-form-complete/${id}${order_id ? `?order_id=${order_id}` : ""}`;

      router.push(redirectUrl);

      setTimeout(() => setIsLoading(false), 10000);
    } catch (error) {
      const errorMessage =
        error.errors && error.errors.length > 0
          ? error.errors[0].message
          : "An error occurred.";

      // <Toast message="Not Applied" type="error" />;
      toast.error(errorMessage, {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });

      setIsLoading(false);

      if (router) {
        setTimeout(() => router.push("/my-application"), 3000);
      }
    }
  };

  const formatFormData = (title, content) => {
    if (title === "General") {
      return <h2 className={styles.categoryTopLabel}>{title}</h2>;
    } else if (title === "Education") {
      return <h2 className={styles.categoryLabel}>{title}</h2>;
    } else if (title === "Gender（性別）") {
      const genderList = {
        M: "Male",
        F: "Female",
        U: "Prefer not to say",
      };
      return (
        <>
          <div className={styles.itemTitle}>{title}</div>
          <div className={styles.itemValue}>{genderList[content]}</div>
        </>
      );
    } else if (Array.isArray(content)) {
      let arrayContent = "";
      content.forEach((arrayItem) => {
        if (content !== "") {
          if (arrayContent !== "") {
            arrayContent += ", " + arrayItem.value;
          } else {
            arrayContent = arrayItem.value;
          }
        }
      });
      return (
        <>
          <div className={styles.itemTitle}>{title}</div>
          <div className={styles.itemValue}>{arrayContent}</div>
        </>
      );
    } else {
      return (
        <>
          <div className={styles.itemTitle}>{title}</div>
          <div className={styles.itemValue}>{content}</div>
        </>
      );
    }
  };

  return (
    <div>
      <div className={styles.infoList}>
        {formatData.map((item, index) => (
          <div key={`item_show_${index}`} className={styles.infoItem}>
            {formatFormData(item.title, item.content)}
          </div>
        ))}{" "}
        {!isTalkSessionEvent && !isCasualEventNJob ? (
          <>
            <div className={styles.uploadCVTitle}> CV Upload</div>
            <div className={styles.cvWrapper}>
              <div className={styles.cvNameFile}>
                English →
                {engNameCV != undefined ? (
                  <span className={"text-primary"}>
                    &nbsp; &nbsp;
                    {engNameCV}
                  </span>
                ) : (
                  <span> &nbsp; &nbsp;no file</span>
                )}
              </div>
              <div className={styles.cvNameFile}>
                Japanese →
                {jpnNameCV != undefined ? (
                  <span className={"text-primary"}>
                    &nbsp; &nbsp;
                    {jpnNameCV}
                  </span>
                ) : (
                  <span> &nbsp; &nbsp;no file</span>
                )}
                {/* {formData.fileName != undefined
              ? formData.fileName.map((item, index) => {
                  if (item.name == "Selected file to Upload") {
                    return <></>;
                  } else {
                    return (
                      <div key={index}>{`${item.type}: ${item.name}`}</div>
                    );
                  }
                })
              : "no file"} */}
              </div>
              {isMidCareer ? (
                <div className={styles.cvNameFile}>
                  Japanese CV2 →
                  {jpnNameCV2 != undefined ? (
                    <span className={"text-primary"}>
                      &nbsp; &nbsp;
                      {jpnNameCV2}
                    </span>
                  ) : (
                    <span> &nbsp; &nbsp;no file</span>
                  )}
                </div>
              ) : (
                ""
              )}
            </div>
          </>
        ) : (
          ""
        )}
        {isLoading ? (
          <div className="text-center">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : (
          <div className="d-flex flex-row justify-content-between">
            <button
              onClick={() => {
                setStatus(1);
              }}
              className={classnames("btn btn-link w-100", styles.btnBack)}
            >
              <span className={styles.btnBackText}>{`Back to Edit`}</span>
            </button>

            <button
              onClick={handleCreateSubmission}
              disabled={disabled}
              className={classnames(
                styles.btnNext,
                "btn btn-link btn-primary w-100"
              )}
            >
              <div className={styles.btnNextText}>{"Apply"}</div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ApplyConfirm;
