import React, { useEffect } from "react";
import classnames from "classnames";
import { useFormik } from "formik";
import * as yup from "yup";
import Spinner from "react-bootstrap/Spinner";
import * as R from "ramda";
import { toast } from "react-toastify";
import cookies from "js-cookie";

import { useRouter, useSearchParams } from "next/navigation";
import styles from "./ConfirmEmail.module.scss";
import listField from "./listField";
import FieldInput from "~/components/Fields/FieldInput";
import { useFieldInputStore } from "~/store";

function FormConfirmEmail(props) {
  const { actionOnSubmit, title, loading } = props;
  const router = useRouter();
  const searchParams = useSearchParams();
  const code = searchParams.get("code");

  const _initialValues = {
    current_email: cookies.get("email") ?? "",
    code_confirm: code ?? "",
  };

  const schema = yup.object({
    current_email: yup
      .string()
      .email("Email must be a valid email")
      .required("Email is a required field"),
    code_confirm: yup.string().required("Code is a required field"),
  });

  const onSubmit = (dataInput) => {
    actionOnSubmit(dataInput);
  };

  const formik = useFormik({
    initialValues: _initialValues,
    validationSchema: schema,
    onSubmit: onSubmit,
  });

  const { handleSubmit, resetForm, validateForm, isValid, dirty, errors } =
    formik;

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

    if (code) {
      validateForm();
    }

    const listener = (event) => {
      if (event.code === "Enter" || event.code === "NumpadEnter") {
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
      <div className={styles.titlePage}>{title}</div>
      <form onSubmit={handleConfirm} className={styles.formContent}>
        {listField.map((it, index) => (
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
              disabled={!isValid || (!code && !dirty)}
            >
              {"Confirm"}
            </button>
          )}
        </div>
      </form>
    </>
  );
}

export default FormConfirmEmail;
