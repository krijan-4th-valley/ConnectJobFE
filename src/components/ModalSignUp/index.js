"use client";
import React, { useState, useContext, useMemo, useEffect } from "react";
import Modal from "react-bootstrap/Modal";
import classnames from "classnames";
import Spinner from "react-bootstrap/Spinner";
import { useFormik } from "formik";
import * as yup from "yup";
import { toast } from "react-toastify";
import { signUp } from "aws-amplify/auth";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import cookies from "js-cookie";
import * as R from "ramda";
import styles from "./ModalSignUp.module.scss";
import { useHeaderStore, useUserStore } from "~/store";
import Checkbox from "~/components/Fields/Checkbox";
// Ensure Amplify is configured
import "../../lib/amplify-client";

import {
  AiFillCloseCircle,
  AiFillEye,
  AiFillEyeInvisible,
} from "react-icons/ai";
import { BsAsterisk } from "react-icons/bs";

function ModalSignUp() {
  const {
    visibleModalSignUp,
    setVisibleModalSignUp,
    setVisibleModalSignIn,
    setVisibleModalFPW,
  } = useHeaderStore();

  const { checkUser } = useUserStore();
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleClose = () => {
    setVisibleModalSignUp(false);
    router.push("/");
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    setVisibleModalFPW(false);
    setVisibleModalSignIn(true);
    setVisibleModalSignUp(false);
    setLoading(false);
    resetForm();
  };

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
    // console.log(dataInput);
    console.log(searchParams.get("ref"));
    setLoading(true);
    try {
      const { email, password } = dataInput;
      let resData = await signUp({
        username: email,
        password: password,
      });
      if (resData) {
        console.log(resData, "resss");
        // await checkUser();
        cookies.set("email", email, { expires: 1 });
        setLoading(false);

        const ref = searchParams.get("ref");
        if (ref) {
          router.push(`/sign-up-success?ref=${encodeURIComponent(ref)}`);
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
    if (!visibleModalSignUp) return;
    const listener = (event) => {
      if (event.code === "Enter" || event.code === "NumpadEnter") {
        console.log("ModalSignUp... Enter key was pressed. Run your function.");
        handleSignUp(event);
      }
    };
    document.addEventListener("keydown", listener);
    return () => {
      document.removeEventListener("keydown", listener);
    };
  }, [visibleModalSignUp]);
  return (
    <Modal
      show={visibleModalSignUp}
      onHide={handleClose}
      centered
      animation={false}
      contentClassName={styles.modalContent}
    >
      <Modal.Body className="p-0">
        <form onSubmit={handleSignUp}>
          <div className={classnames(styles.loginHeader)}>
            <img
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/logo.png`}
              alt="logo"
            />
            <div className={styles.titleSignUp}>{"Sign Up"}</div>
          </div>
          <div
            className={classnames(styles.cross)}
            onClick={() => {
              handleClose();
            }}
          >
            <AiFillCloseCircle />
          </div>
          <div className="form-group">
            <div className={styles.textLabel}>
              <span>{"Email"}</span>
              <span className={styles.textLabelNote}>
                {" (Please do not use the University email)"}
              </span>
              <BsAsterisk />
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
            <div className={styles.textLabel}>
              {"Password"} <BsAsterisk />
            </div>
            <div style={{ position: "relative" }}>
              <input
                name="password"
                type={show ? "" : "password"}
                id="password"
                className={classnames("form-control", styles.fieldInput)}
                value={values?.password}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="current-password"
              />
              {!show ? (
                <AiFillEye
                  className={classnames(styles.svgOpen)}
                  onClick={() => {
                    setShow(true);
                  }}
                />
              ) : (
                <AiFillEyeInvisible
                  className={classnames(styles.svgOpen)}
                  onClick={() => {
                    setShow(false);
                  }}
                />
              )}
            </div>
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

          <div className="d-flex justify-content-center w-100 mt-4">
            <p style={{ fontWeight: "500" }}>
              Already have an account?{" "}
              <span
                className={classnames(styles.signIn)}
                onClick={handleSignIn}
              >
                Log In
              </span>
            </p>
          </div>
          <div className={styles.noteLogin}>
            {
              "If you have a Connect Job Workers, Connect Study Nihongo, or Connect Study Abroad account, you can "
            }
            <span className={styles.noteLink} onClick={handleSignIn}>
              {"Log in"}
            </span>
            {" with that account."}
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
}

export default ModalSignUp;
