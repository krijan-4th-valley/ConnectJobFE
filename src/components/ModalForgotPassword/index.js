import React, { useContext, useEffect, useState, useMemo } from "react";
import Link from "next/link";
import Modal from "react-bootstrap/Modal";
import classnames from "classnames";
import { useFormik } from "formik";
import * as yup from "yup";
import Spinner from "react-bootstrap/Spinner";
import { forgotPassword } from "aws-amplify/auth";
import cookies from "js-cookie";
// Ensure Amplify is configured
import "../../lib/amplify-client";

import styles from "./styles.module.scss";
import { useHeaderStore } from "~/store";

function ModalForgotPassword() {
  const { visibleModalFPW, setVisibleModalFPW } = useHeaderStore();
  const [loading, setLoading] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState(false);
  const [error, setError] = useState("");

  const _initialValues = useMemo(() => {
    return {
      email: "",
    };
  }, []);

  const schema = useMemo(
    () =>
      yup.object({
        email: yup
          .string()
          .email("Email must be a valid email")
          .required("Email is a required field"),
      }),
    []
  );

  const onSubmit = async ({ email }) => {
    setLoading(true);
    try {
      let res = await forgotPassword({ username: email });
      if (res) {
        setRequestSuccess(true);
        setLoading(false);
        cookies.set("email", email, { expires: 1 });
      }
    } catch (e) {
      console.log(e);
      setLoading(false);
      setError(e?.message ?? "");
    }
  };

  const formik = useFormik({
    initialValues: _initialValues,
    validationSchema: schema,
    onSubmit: onSubmit,
  });

  const {
    handleSubmit,
    handleChange,
    handleBlur,
    validateForm,
    resetForm,
    values,
    errors,
    isValid,
    dirty,
    touched,
  } = formik;

  const handleClose = () => {
    setVisibleModalFPW(false);
    setLoading(false);
    setRequestSuccess(false);
    resetForm();
  };

  const handleSend = (e) => {
    e.preventDefault();
    validateForm();
    if (!isValid) return;
    handleSubmit();
  };

  useEffect(() => {
    resetForm();
  }, []);

  useEffect(() => {
    const listener = (event) => {
      if (!visibleModalFPW) return;
      if (event.code === "Enter" || event.code === "NumpadEnter") {
        console.log(
          "ModalForgotPassword... Enter key was pressed. Run your function."
        );
        if (loading === false && requestSuccess === true) {
          handleClose();
        } else {
          handleSend(event);
        }
      }
    };
    document.addEventListener("keydown", listener);
    return () => {
      document.removeEventListener("keydown", listener);
    };
  }, [visibleModalFPW, loading, requestSuccess]);

  const renderAlterSuccess = () => {
    return (
      <>
        <div className="text-center">
          <img
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/logo.svg`}
            alt="logo"
          />
        </div>
        <div className={styles.titleAlterSuccess}>
          {
            "Password reset information has been sent to your registered address."
          }
        </div>
        <div className={styles.textHightLight}>
          {"Please check your email."}
        </div>
        <div className={styles.textNote}>
          {`The password reset information has been sent to the email address below. Please login again from the given URL.\n${values?.email}`}
        </div>
        <Link href="/reset-password">
          <button className={classnames("btn", styles.btnSend)}>{"ok"}</button>
        </Link>
      </>
    );
  };

  const renderFormSendMail = () => (
    <form onSubmit={handleSend}>
      <div className="text-center">
        <img
          src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/logo.svg`}
          alt="logo"
        />
      </div>
      <div className={styles.contentForm}>
        <div className={styles.titleFPW}>{"Forgot your password?"}</div>
        <div className="text-center">
          <div className="text-danger">{error}</div>
        </div>
        <div className={classnames("form-group", styles.groupField)}>
          <div className={styles.textLabel}>{"Email"}</div>
          <input
            name="email"
            type="email"
            id="email"
            className={classnames("form-control", styles.fieldInput)}
            value={values?.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors["email"] && touched["email"] && (
            <span className="text-danger">{errors["email"]}</span>
          )}
        </div>
        <div className="text-center">
          {loading ? (
            <Spinner animation="border" variant="primary" />
          ) : (
            <button
              type="submit"
              onClick={handleSend}
              className={classnames("btn", styles.btnSend)}
              disabled={!isValid || !dirty}
            >
              {"submit"}
            </button>
          )}
        </div>
      </div>
    </form>
  );

  const renderContent = () => {
    if (loading === false && requestSuccess === true) {
      return renderAlterSuccess();
    } else {
      return renderFormSendMail();
    }
  };

  return (
    <Modal
      show={visibleModalFPW}
      onHide={handleClose}
      centered
      animation={false}
      contentClassName={styles.modalContent}
    >
      <Modal.Body className="p-0">{renderContent()}</Modal.Body>
    </Modal>
  );
}

export default ModalForgotPassword;
