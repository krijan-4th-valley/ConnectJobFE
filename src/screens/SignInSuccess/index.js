import React, { useContext, useEffect, useState } from "react";
import Head from "next/head";
import { Spinner } from "react-bootstrap";
import styles from "./SignInSuccess.module.scss";
import UserContext from "~/context/UserContext";
import withLayout from "~/utils/withLayout";
import withAuth from "~/utils/withAuth";
import { useRouter } from "next/navigation";

function SignInSuccess() {
  const { getOnboardingStatus } = useContext(UserContext);
  const router = useRouter();
  const [status, setStatus] = useState("");

  const checkStatus = async () => {
    const temp_status = await getOnboardingStatus();
    setStatus(temp_status);
  };

  checkStatus();

  console.log("router", router);

  useEffect(() => {
    if (status !== "") {
      if (!status) {
        if (router.query.ref) {
          router.push({
            pathname: "/select-category",
            query: {
              ref: router.query.ref || undefined, // Ensure ref is only included if it exists
            },
          });
        } else {
          router.push({
            pathname: "/select-category",
            query: {
              ref: router.query.ref || undefined, // Ensure ref is only included if it exists
            },
          });
        }
      } else if (status) {
        if (router.query.dormant === "true") {
          if (router.query.ref) {
            router.push({
              pathname: "/select-category",
              query: {
                ref: router.query.ref || undefined, // Ensure ref is only included if it exists
                dormant: true,
              },
            });
          } else {
            router.push({
              pathname: "/select-category",
              query: {
                ref: router.query.ref || undefined, // Ensure ref is only included if it exists
                dormant: true,
              },
            });
          }
        } else {
          window.history.go(-2);
        }
      }
    }
  }, [status]);

  return (
    <>
      <Head>
        <title>{"Sign In Success"}</title>
      </Head>
      <div className={styles.containerPadding}>
        <Spinner size="lg" animation="border" variant="primary" />
      </div>
    </>
  );
}

export default withAuth(withLayout(SignInSuccess, "no_header"), false);
