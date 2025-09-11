import React, { useState, useMemo, useContext, useEffect } from "react";
import Head from "next/head";
import classnames from "classnames";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as yup from "yup";
import { Auth } from "aws-amplify";
import { toast } from "react-toastify";
import * as R from "ramda";
import cookies from "js-cookie";
import Spinner from "react-bootstrap/Spinner";

import styles from "./SignUp.module.scss";
import withLayout from "~/utils/withLayout";
import withAuth from "~/utils/withAuth";
import Checkbox from "~/components/Fields/Checkbox";
import { useUserStore } from "~/store";

function Page() {
  const { checkUser } = useUserStore();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const _initialValues = useMemo(() => {
    return {
      email: "",
      password: "",
      agree_terms: false,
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
          .matches(
            /.*[0-9].*/,
            "Your password must contain at least one numeric"
          )
          .matches(
            /.*[\!\.\?\+\$\%\#\&\*\=\@\_\-].*/,
            "Your password must contain at least one special characters (!.?+$%#&*=@-_)"
          )
          .required("Password is a required field"),
        agree_terms: yup
          .boolean()
          .oneOf([true], "Require agree term")
          .required("Require agree term"),
      }),
    []
  );

  const onSubmit = async (dataInput) => {
    setLoading(true);
    try {
      const { email, password } = dataInput;
      let resData = await Auth.signUp({
        username: email,
        password: password,
      });
      if (resData) {
        await checkUser();
        cookies.set("email", email, { expires: 1 });
        setLoading(false);

        if (router.query.ref) {
          router.push({
            pathname: "/sign-up-success",
            query: {
              ref: router.query.ref,
            },
          });
        } else {
          router.push("/sign-up-success");
        }
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
      toast.error(error?.message ?? "", {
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
    validateForm,
    handleChange,
    handleBlur,
    resetForm,
    values,
    dirty,
    isValid,
    errors,
    touched,
  } = formik;

  useEffect(() => {
    resetForm();
  }, []);

  const handleSignUp = (e) => {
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
    const listener = (event) => {
      if (event.code === "Enter" || event.code === "NumpadEnter") {
        console.log("SignUp... Enter key was pressed. Run your function.");
        handleSignUp(event);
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
        <title>{"Sign Up"}</title>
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
        <div className={styles.titlePage}>{"Sign Up"}</div>
        <form onSubmit={handleSignUp} className={styles.formContent}>
          <div className="form-group">
            <div className={styles.textLabel}>
              <span>{"Email"}</span>
              <span className={styles.textLabelNote}>
                {" (Please do not use the University email)"}
              </span>
            </div>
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
          <div className="form-group mb-0">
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
          <div
            className={classnames(
              "d-flex flex-row justify-content-center",
              styles.boxAgreeTerms
            )}
          >
            <Checkbox
              label=""
              name="agree_terms"
              style={styles.checkboxInput}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <div className={styles.agreeTermsLabel}>
              <span>{"I agree to the "}</span>
              <Link
                href="/term-of-use/en"
                target="_blank"
                className={styles.agreeTermsLabelLink}
              >
                {"Terms of Use "}
              </Link>
              <span>{"and "}</span>
              <a
                className={styles.agreeTermsLabelLink}
                target="_blank"
                href="https://www.4th-valley.com/privacypolicy_en"
              >
                {"Privacy Policy."}
              </a>
              <br />
              <Link
                href="/term-of-use/ja"
                target="_blank"
                className={styles.agreeTermsLabelLink}
              >
                {"利用規約"}
              </Link>
              <span>{"と"}</span>
              <a
                className={styles.agreeTermsLabelLink}
                target="_blank"
                href="https://www.4th-valley.com/privacypolicy/"
              >
                {"プライバシーポリシー"}
              </a>
              <span>{"に同意します。"}</span>
            </div>
          </div>
          {errors["agree_terms"] && touched["agree_terms"] && (
            <div className="text-danger text-center">
              {errors["agree_terms"]}
            </div>
          )}
          <div className={classnames("text-center", styles.boxBtnSignUp)}>
            {loading ? (
              <Spinner animation="border" variant="primary" />
            ) : (
              <button
                type="submit"
                onClick={handleSignUp}
                className={classnames("btn", styles.btnSignUp)}
                disabled={!isValid || !dirty}
              >
                {"sign up"}
              </button>
            )}
          </div>
          <div className={styles.btnSignIn}>
            <Link href="/sign-in">{"Already have an account? Log in"}</Link>
          </div>
          <div className={styles.noteLogin}>
            {
              "If you have a Connect Job Workers, Connect Study Nihongo, or Connect Study Abroad account, you can "
            }
            <span className={styles.noteLink}>
              <Link href="/sign-in">{"Log in"}</Link>
            </span>
            {" with that account."}
          </div>
        </form>
      </div>
    </>
  );
}

export default withAuth(withLayout(Page, "no_header"), false);
