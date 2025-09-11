import React, { useEffect } from "react";
import classnames from "classnames";
import { useFormik } from "formik";
import * as yup from "yup";
import Spinner from "react-bootstrap/Spinner";
import * as R from "ramda";
import { toast } from "react-toastify";

import styles from "./ResetPassword.module.scss";
import FieldInput from "~/components/Fields/FieldInput";
import { useFieldInputStore } from "~/store";
import listFieldChangePassword from "./listFieldChangePassword";

function FormChangePassword(props) {
  const { actionOnSubmit, title, loading } = props;

  const _initialValues = {
    old_password: "",
    new_password: "",
    re_password: "",
  };

  const schema = yup.object({
    old_password: yup
      .string()
      .min(8, "Password should contains at least 8 characters")
      .max(50, "Password should contains at most 50 characters")
      .matches(
        /.*[a-z].*/,
        "Your password must contain at least one lower letter"
      )
      .matches(
        /.*[A-Z].*/,
        "Your password must contain at least one upper letter"
      )
      .matches(/.*[0-9].*/, "Your password must contain at least one numeric")
      .matches(
        /.*[\!\.\?\+\$\%\#\&\*\=\@\_\-].*/,
        "Your password must contain at least one special characters (!.?+$%#&*=@-_)"
      )
      .required("Password is a required field"),
    new_password: yup
      .string()
      .min(8, "Password should contains at least 8 characters")
      .max(50, "Password should contains at most 50 characters")
      .matches(
        /.*[a-z].*/,
        "Your password must contain at least one lower letter"
      )
      .matches(
        /.*[A-Z].*/,
        "Your password must contain at least one upper letter"
      )
      .matches(/.*[0-9].*/, "Your password must contain at least one numeric")
      .matches(
        /.*[\!\.\?\+\$\%\#\&\*\=\@\_\-].*/,
        "Your password must contain at least one special characters (!.?+$%#&*=@-_)"
      )
      .required("Password is a required field"),
    re_password: yup
      .string()
      .oneOf([yup.ref("new_password")], "Passwords must match")
      .required("Password confirmation is a required field"),
  });

  const onSubmit = (dataInput) => {
    actionOnSubmit(dataInput);
  };

  const formik = useFormik({
    initialValues: _initialValues,
    validationSchema: schema,
    onSubmit: onSubmit,
  });

  const { handleSubmit, resetForm, validateForm, isValid, dirty } = formik;

  const handleConfirm = (e) => {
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
    resetForm();

    const listener = (event) => {
      if (event.code === "Enter" || event.code === "NumpadEnter") {
        console.log(
          "FormChangePassword... Enter key was pressed. Run your function."
        );
        handleConfirm(event);
      }
    };
    document.addEventListener("keydown", listener);
    return () => {
      document.removeEventListener("keydown", listener);
    };
  }, []);

  const { setFormik } = useFieldInputStore();

  useEffect(() => {
    setFormik(formik);
  }, [formik, setFormik]);

  return (
    <>
      <div className={styles.titleResetPassword}>{title}</div>
      <form onSubmit={handleConfirm} className={styles.formContent}>
        {listFieldChangePassword.map((it, index) => (
          <FieldInput {...it} key={`field_input_${index}`} />
        ))}
        <div className={classnames("text-center", styles.boxConfirm)}>
          {loading ? (
            <Spinner animation="border" variant="primary" />
          ) : (
            <button
              type="submit"
              className={classnames("btn", styles.btnConfirm)}
              onClick={handleConfirm}
              disabled={!isValid || !dirty}
            >
              {"Confirm"}
            </button>
          )}
        </div>
      </form>
    </>
  );
}

export default FormChangePassword;
