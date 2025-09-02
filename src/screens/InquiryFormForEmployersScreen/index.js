import React, { useState, useEffect } from "react";
import classNames from "classnames";
import styles from "./styles.module.scss";
import withLayout from "~/utils/withLayout";
import withAuth from "~/utils/withAuth";
import Head from "next/head";
import { useFormik } from "formik";
import * as Yup from "yup";

import HeaderForEmployers from "~/components/HeaderForEmployers";
import FooterForEmployers from "~/components/FooterForEmployers";

function InquiryFormForEmployers() {
  const initialValues = {
    company: "",
    last_name: "",
    first_name: "",
    email: "",
    phone: "",
    privacy: false,
  };

  const validationSchema = Yup.object({
    company: Yup.string()
      .required("貴社名 は必須項目です")
      .max(200, "入力できる最大文字数(200文字)を超えています"),
    last_name: Yup.string()
      .required("姓 は必須項目です")
      .max(80, "入力できる最大文字数(80文字)を超えています"),
    first_name: Yup.string()
      .required("名 は必須項目です")
      .max(80, "入力できる最大文字数(80文字)を超えています"),
    email: Yup.string()
      .email("無効なメールアドレスです")
      .required("メール は必須項目です"),
    phone: Yup.string()
      .matches(/^[0-9-\s]+$/, "無効な電話番号です")
      .required("電話番号 は必須項目です")
      .max(40, "入力できる最大文字数(40文字)を超えています"),
    privacy: Yup.boolean().oneOf(
      [true],
      "個人情報の取扱いについてご同意の上、ボタンをクリックしてください"
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
  });

  const { handleChange, handleBlur, isValid, values, touched, errors } = formik;

  //   Submit button works if all the must fields have data input &  no field has wrong input
  const buttonSubmit = () => {
    let count = 0;
    for (let key in values) {
      if (!values[key] === "" || !values[key] === false) {
        count += 1;
      }
    }

    if (count > 0) {
      if (
        values["00N5h00000678Ns"] ||
        values["00N5h00000678Nx"] ||
        values["00NA7000000NlbU"] ||
        values["00NA7000000Nsxq"]
      ) {
        return (
          <div className={classNames(styles.btnDiv)}>
            <button
              type="submit"
              className={classNames(
                "btn btn-primary px-4 py-2",
                styles.btnSubmit
              )}
              disabled={!isValid}
            >
              送信する
            </button>
          </div>
        );
      } else {
        return (
          <div className={classNames(styles.btnDiv)}>
            <button
              type="submit"
              className={classNames(
                "btn btn-primary px-4 py-2",
                styles.btnSubmit
              )}
              disabled
            >
              送信する
            </button>
          </div>
        );
      }
    } else {
      return (
        <div className={classNames(styles.btnDiv)}>
          <button
            type="submit"
            className={classNames(
              "btn btn-primary px-4 py-2",
              styles.btnSubmit
            )}
            disabled
          >
            必要項目をご記載ください
          </button>
        </div>
      );
    }
  };

  // checkbox - set values
  const [inquiry, setInquiry] = useState();
  const [download, setDownload] = useState();
  const [tempDownload, setTempDownload] = useState();
  const [tempDownload_2, setTempDownload_2] = useState();

  useEffect(() => {
    // General inquiry
    if (values["00N5h00000678Ns"] == true) {
      setInquiry("1");
    }
    // Inquiry Download Material
    if (values["00N5h00000678Nx"] == true) {
      setDownload("1");
    }
    // Temporary Inquiry Download Material
    if (values["00NA7000000NlbU"] == true) {
      setTempDownload("1");
    }
    if (values["00NA7000000Nsxq"] == true) {
      setTempDownload_2("1");
    }
  }, [values]);

  return (
    <>
      <Head>
        <meta httpEquiv="Content-Type" content="text/html" charSet="utf-8" />
        <title>{"お問い合わせ・資料ダウンロードはこちら"}</title>
      </Head>

      <div className={classNames("container-padding", styles.container)}>
        <HeaderForEmployers headerType={"normal"} />

        {/* Title */}
        <div className={classNames("text-center", styles.title)}>
          お問い合わせ・資料ダウンロードはこちら
        </div>
        {/* Photo */}
        <div className={classNames("row", styles.body)}>
          <div
            className={classNames(
              "col-lg-6",
              "col-md-6",
              "col-sm-6",
              "col-xs-12",
              styles.info
            )}
          >
            <div className={classNames(styles.boxMaterial)}>
              {" "}
              <div className={classNames(styles.imgWrapper)}>
                <img
                  alt="inquiryMaterial"
                  className={classNames(styles.img)}
                  src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/inquiryform-foremployers.png`}
                />
              </div>
              <div className={classNames(styles.imgTextWrapper)}>
                <div className={classNames(styles.overview)}>
                  <p className={classNames(styles.overviewTitle)}>
                    この資料からわかること
                  </p>
                  <ul>
                    <li>サービスの概要</li>
                    <li>サービスの特長、費用</li>
                    <li>採用支援事例</li>
                  </ul>
                </div>
                <div className={classNames(styles.contact)}>
                  ２営業日以内に担当者よりご入力いただいた
                  <br />
                  メールアドレス宛にご連絡・資料を送付いたします。
                </div>
              </div>
            </div>
          </div>

          {/* FORM */}
          <div
            className={classNames(
              "col-lg-6",
              "col-md-6",
              "col-sm-6",
              "col-xs-12",
              styles.form
            )}
          >
            <div className={classNames("row", styles.formTitle)}>
              下記フォームへ必要事項をご記入ください。
            </div>
            <form
              action="https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8"
              method="POST"
            >
              <input type="hidden" name="oid" value="00D5h000000JBdJ" />
              <input
                type="hidden"
                name="retURL"
                value={`${process.env.NEXT_PUBLIC_URL}/for-employers/inquiry-form-complete`} // for amplify projects
              />

              {/* Note: These items are optional debug elements. Uncomment these lines if you are testing in debug mode. */}
              {/* <input type="hidden" name="debug" value="1" /> */}
              {/* <input type="hidden" name="debugEmail" value="<your email address>" /> */}

              {/* Company Name */}
              <div className={classNames("row", styles.formItem)}>
                <label htmlFor="company" className={styles.formText}>
                  貴社名
                </label>

                <div className="col-12">
                  <input
                    id="company"
                    name="company"
                    type="text"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.company}
                    className={styles.formInput}
                  />
                  {touched.company && errors.company ? (
                    <div
                      className={classNames("text-danger", styles.formError)}
                    >
                      {errors.company}
                    </div>
                  ) : null}
                </div>
              </div>
              {/* Last Name */}
              <div className={classNames("row", styles.formItem)}>
                <label htmlFor="last_name" className={styles.formText}>
                  姓
                </label>

                <div className="col-12">
                  <input
                    id="last_name"
                    name="last_name"
                    type="text"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.last_name}
                    className={styles.formInput}
                  />
                  {touched.last_name && errors.last_name ? (
                    <div
                      className={classNames("text-danger", styles.formError)}
                    >
                      {errors.last_name}
                    </div>
                  ) : null}
                </div>
              </div>
              {/* First Name */}
              <div className={classNames("row", styles.formItem)}>
                <label htmlFor="first_name" className={styles.formText}>
                  名
                </label>
                <div className="col-12">
                  <input
                    id="first_name"
                    name="first_name"
                    type="text"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.first_name}
                    className={styles.formInput}
                  />
                  {touched.first_name && errors.first_name ? (
                    <div
                      className={classNames("text-danger", styles.formError)}
                    >
                      {errors.first_name}
                    </div>
                  ) : null}
                </div>
              </div>
              {/* email  */}
              <div className={classNames("row", styles.formItem)}>
                <label htmlFor="email" className={styles.formText}>
                  メール
                </label>

                <div className="col-12">
                  <input
                    id="email"
                    name="email"
                    type="text"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.email}
                    className={styles.formInput}
                  />
                  {touched.email && errors.email ? (
                    <div
                      className={classNames("text-danger", styles.formError)}
                    >
                      {errors.email}
                    </div>
                  ) : null}
                </div>
              </div>
              {/* Phone  */}
              <div className={classNames("row", styles.formItem)}>
                <label htmlFor="phone" className={styles.formText}>
                  電話
                </label>

                <div className="col-12">
                  <input
                    id="phone"
                    name="phone"
                    type="text"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.phone}
                    className={styles.formInput}
                  />
                  {touched.phone && errors.phone ? (
                    <div
                      className={classNames("text-danger", styles.formError)}
                    >
                      {errors.phone}
                    </div>
                  ) : null}
                </div>
              </div>

              {/* # this hidden info is required because each recode to be recognized which devision, which way. */}

              <input
                type="hidden"
                id="lead_source"
                name="lead_source"
                value="Inquiry from LP"
              />
              <input
                type="hidden"
                id="00N5h0000065YDZ"
                name="00N5h0000065YDZ"
                value="EHI"
              />

              {/* Checkboxes */}
              <div className={classNames("row", styles.inquiryTitle)}>
                お問い合わせ項目
              </div>
              <p className={classNames("row", styles.inquirySubtitle)}>
                <span>&nbsp;*&nbsp;</span>{" "}
                少なくとも一つのチェックボックスを選択してください。
              </p>

              {/* check if general inquiry */}
              <div className={classNames(styles.inquiryCheck)}>
                <input
                  id="00N5h00000678Ns"
                  name="00N5h00000678Ns"
                  type="checkbox"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={inquiry}
                  className={classNames(styles.inquiryInput)}
                />
                <label
                  htmlFor="00N5h00000678Ns"
                  className={classNames(styles.inquiryLabel)}
                >
                  Connect Job サービスに関する<span>お問い合わせ</span>
                </label>
              </div>

              {/* check if inquiry for download */}
              <div className={classNames(styles.inquiryCheck)}>
                <input
                  id="00N5h00000678Nx"
                  name="00N5h00000678Nx"
                  type="checkbox"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={download}
                  className={classNames(styles.inquiryInput)}
                />
                <label
                  htmlFor="00N5h00000678Nx"
                  className={classNames(styles.inquiryLabel)}
                >
                  Connect Job サービスについての<span>資料ダウンロード</span>
                </label>
              </div>

              {/* check if inquiry for temp download */}
              <div className={classNames(styles.inquiryCheck)}>
                <input
                  id="00NA7000000NlbU"
                  name="00NA7000000NlbU"
                  type="checkbox"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={tempDownload}
                  className={classNames(styles.inquiryInput)}
                />
                <label
                  htmlFor="00NA7000000NlbU"
                  className={classNames(styles.inquiryLabel)}
                >
                  国内留学生イベント向けに関する
                  <span>資料ダウンロード</span>
                </label>
              </div>

              {/* check if inquiry for temp download 2 */}
              <div className={classNames(styles.inquiryCheck)}>
                <input
                  id="00NA7000000Nsxq"
                  name="00NA7000000Nsxq"
                  type="checkbox"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={tempDownload_2}
                  className={classNames(styles.inquiryInput)}
                />
                <label
                  htmlFor="00NA7000000Nsxq"
                  className={classNames(styles.inquiryLabel)}
                >
                  日本人正規留学生サービスに関する
                  <span>資料ダウンロード</span>
                </label>
              </div>

              {/* privacy policy text */}
              <div className={classNames("row")}>
                <div className={classNames(styles.privacyPolicy)}>
                  お問い合わせ内容に含まれる個人情報の取り扱いにつきましては、「
                  <a href="https://www.4th-valley.com/privacypolicy">
                    当社における個人情報の取扱いについて
                  </a>
                  」を必ずご一読ください。
                  <br />
                  <br />
                  また同意のうえで、下のチェックボックスを<span>必ず</span>
                  選択してください。
                </div>
              </div>
              {/* privacy policy checkbox */}
              <div className={classNames(styles.inquiryCheck)}>
                <input
                  id="privacy"
                  name="privacy"
                  type="checkbox"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.privacy}
                  className={classNames(styles.inquiryInput)}
                />
                <label
                  htmlFor="privacy"
                  className={classNames(styles.inquiryLabel)}
                >
                  「
                  <a href="https://www.4th-valley.com/privacypolicy">
                    当社における個人情報の取扱いについて
                  </a>
                  」へ同意
                </label>
                {touched.privacy && errors.privacy ? (
                  <div className={classNames("text-danger", styles.formError)}>
                    {errors.privacy}
                  </div>
                ) : null}
              </div>
              {buttonSubmit()}
            </form>
          </div>
        </div>
      </div>
      <FooterForEmployers />
    </>
  );
}

export default withAuth(
  withLayout(InquiryFormForEmployers, "no_header", "no_footer"),
  false
);
