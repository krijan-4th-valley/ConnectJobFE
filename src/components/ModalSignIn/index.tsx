import React, { useContext, useEffect, useState, useMemo } from "react";
import Modal from "react-bootstrap/Modal";
import Spinner from "react-bootstrap/Spinner";
import classnames from "classnames";
import { useFormik } from "formik";
import * as yup from "yup";
import { signIn, confirmSignIn, getCurrentUser } from "aws-amplify/auth";
import { toast } from "react-toastify";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import cookies from "js-cookie";
import styles from "./styles.module.scss";
import { useHeaderStore, useUserStore } from "~/store";
import {
  AiFillCloseCircle,
  AiFillEye,
  AiFillEyeInvisible,
} from "react-icons/ai";
import { BsAsterisk } from "react-icons/bs";
// Ensure Amplify is configured
import "../../lib/amplify-client";

function ModalSignIn() {
  const {
    visibleModalSignIn,
    setVisibleModalSignIn,
    setVisibleModalFPW,
    setVisibleModalSignUp,
    setVisibleModalResend,
  } = useHeaderStore();
  const { checkStatus, getCandidateLoginData, checkUser } = useUserStore();
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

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
  const onSubmit = async ({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) => {
    setLoading(true);
    try {
      let user = await signIn({ username: email, password });
      console.log("user", user);
      if (
        user.nextStep.signInStep ===
        "CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED"
      ) {
        await confirmSignIn({ challengeResponse: password });
        user = await signIn({ username: email, password });
      }
      if (user) {
        // User is already authenticated after successful sign in
        // In v6, we can use getCurrentUser() if we need to verify the current user
        try {
          const currentUser = await getCurrentUser();
          console.log("Current authenticated user:", currentUser);
        } catch (error) {
          console.log("No current user found:", error);
        }
      }
      console.log("user", user);
      // if (user) {
      //   await getCandidateLoginData();
      //   await checkStatus();
      //   await checkUser();

      //   setVisibleModalSignIn(false);
      //   const ref = searchParams.get("ref");
      //   if (ref) {
      //     router.push(ref);
      //   } else {
      //     router.push(pathname);
      //   }
      // }
    } catch (error) {
      console.log(error, "error");
      setLoading(false);
      //       toast.error(error?.message ?? "", {
      //   position: toast.POSITION.TOP_RIGHT,
      //   style: { marginTop: "40px" },
      // });
      // toast.error(error?.message ?? "", {
      // if (error.code === "UserNotConfirmedException") {
      //   cookies.set("email", email, { expires: 1 });
      //   setVisibleModalSignIn(false);
      //   setVisibleModalResend(true);
      // }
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

  const handleClose = () => {
    setVisibleModalSignIn(false);
    router.push("/");
    setLoading(false);
    resetForm();
  };

  const handleForgotPassword = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setVisibleModalFPW(true);
    setVisibleModalSignIn(false);
    setVisibleModalSignUp(false);
    setLoading(false);
    resetForm();
  };

  const handleSignUp = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setVisibleModalFPW(false);
    setVisibleModalSignIn(false);
    setVisibleModalSignUp(true);
    setLoading(false);
    resetForm();
  };

  const handleSignIn = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    validateForm();
    if (!isValid) return;
    handleSubmit();
  };

  useEffect(() => {
    if (!visibleModalSignIn) return;
    const listener = (event: KeyboardEvent) => {
      if (event.code === "Enter" || event.code === "NumpadEnter") {
        console.log("ModalSignIn... Enter key was pressed. Run your function.");
        handleSubmit();
      }
    };
    document.addEventListener("keydown", listener);
    return () => {
      document.removeEventListener("keydown", listener);
    };
  }, [visibleModalSignIn, handleSubmit]);

  return (
    <Modal
      show={visibleModalSignIn}
      onHide={handleClose}
      centered
      animation={false}
      contentClassName={styles.modalContent || ""}
    >
      <Modal.Body className="p-0">
        <form onSubmit={handleSubmit}>
          <div className={classnames(styles.loginHeader)}>
            <img
              src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/logo.png`}
              alt="logo"
            />
            <div className={styles.titleLogin}>Log In</div>
            <div className={classnames(styles.cross)} onClick={handleClose}>
              <AiFillCloseCircle />
            </div>
          </div>
          <div className="form-group">
            <div className={styles.textLabel}>
              {"Email"}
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
              {"Password"}
              <BsAsterisk />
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
          <div className="text-left">
            <button
              onClick={handleForgotPassword}
              className={classnames("btn", styles.btnForgotPassword)}
            >
              {"Forgot your password?"}
            </button>
          </div>
          <div className="text-center">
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
            <div className="d-flex justify-content-center w-100 mt-4">
              <p style={{ fontWeight: "500" }}>
                Don't have an account yet?{" "}
                <span
                  className={classnames(styles.signUp)}
                  onClick={handleSignUp}
                >
                  Sign Up
                </span>
              </p>
            </div>
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
}

export default ModalSignIn;
