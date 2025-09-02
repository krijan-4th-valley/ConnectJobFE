import React, { useContext, useEffect, useState, useMemo } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Spinner from "react-bootstrap/Spinner";
import classnames from "classnames";
import { useFormik } from "formik";
import * as yup from "yup";
import { Auth } from "aws-amplify";
import { toast } from "react-toastify";
import * as R from "ramda";

import UserContext from "~/context/UserContext";
import withLayout from "~/utils/withLayout";
import withAuth from "~/utils/withAuth";
import styles from "./SignIn.module.scss";

function Page() {
  const { checkUser, getCandidateLoginData, checkStatus } =
    useContext(UserContext);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const _initialValues = useMemo(() => {
    return {
      email: "",
      password: "",
    };
  }, []);

  const schema = useMemo(
    () =>
      yup.object({
        email: yup
          .string()
          .email("Email must be a valid email")
          .required("Email is a required field"),
        password: yup
          .string()
          .min(8, "Password must be at least 8 characters")
          .max(50, "Password must be at most 50 characters")
          .required("Password is a required field"),
      }),
    []
  );

  const onSubmit = async ({ email, password }) => {
    setLoading(true);
    try {
      let user = await Auth.signIn(email, password);
      if (user.challengeName === "NEW_PASSWORD_REQUIRED") {
        await Auth.completeNewPassword(user, password);
        await Auth.signIn(email, password);
      }
      if (user) {
        await getCandidateLoginData();
        await checkUser();
        await checkStatus();
      }
      setLoading(false);
    } catch (e) {
      setLoading(false);
      toast.error(e?.message ?? "", {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });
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
    resetForm,
    validateForm,
    values,
    errors,
    isValid,
    dirty,
    touched,
  } = formik;

  const handleSignIn = (e) => {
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
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const listener = (event) => {
      if (event.code === "Enter" || event.code === "NumpadEnter") {
        console.log("SignIn... Enter key was pressed. Run your function.");
        handleSignIn(event);
      }
    };
    document.addEventListener("keydown", listener);
    return () => {
      document.removeEventListener("keydown", listener);
    };
  }, [JSON.stringify(errors)]);

  return (
    <>
      <Head>
        <title>{"Sign In"}</title>
      </Head>
      <div className="container-padding">
        <div className="text-center my-5">
          <Link href="/">
            <img
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/logo.svg`}
              alt="logo"
              className={styles.bannerLogo}
            />
          </Link>
        </div>
        <div className={styles.titlePage}>{"LOGIN"}</div>
        <form onSubmit={handleSignIn} className={styles.formContent}>
          <div className={classnames("form-group", styles.boxField)}>
            <div className={styles.textLabel}>{"Email"}</div>
            <input
              name="email"
              type="email"
              id="email"
              className={classnames("form-control", styles.fieldInput)}
              value={values?.email}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="email"
            />
            {errors["email"] && touched["email"] && (
              <span className="text-danger">{errors["email"]}</span>
            )}
          </div>
          <div className={classnames("form-group", styles.boxField)}>
            <div className={styles.textLabel}>{"Password"}</div>
            <input
              name="password"
              type="password"
              id="password"
              className={classnames("form-control", styles.fieldInput)}
              value={values?.password}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="current-password"
            />
            {errors["password"] && touched["password"] && (
              <span className="text-danger">{errors["password"]}</span>
            )}
          </div>
          <div className={classnames("text-center", styles.boxButtonLogin)}>
            {loading ? (
              <Spinner animation="border" variant="primary" />
            ) : (
              <button
                type="submit"
                onClick={handleSignIn}
                className={classnames("btn", styles.btnLogin)}
                disabled={!isValid || !dirty}
              >
                {"log in"}
              </button>
            )}
          </div>
        </form>
      </div>
    </>
  );
}

export default withAuth(withLayout(Page, "no_header"), false);
