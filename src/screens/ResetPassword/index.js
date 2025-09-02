import React, { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { Auth } from "aws-amplify";
import { toast } from "react-toastify";
import cookies from "js-cookie";

import styles from "./styles.module.scss";
import withLayout from "~/utils/withLayout";
import AlterSuccess from "~/components/ResetPassword/AlterSuccess";
import FormResetPassword from "~/components/ResetPassword/FormResetPassword";
import withAuth from "~/utils/withAuth";

function Page() {
  const [requestSuccess, setRequestSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const actionOnSubmit = async ({
    current_email,
    reset_code,
    new_password,
  }) => {
    setLoading(true);
    try {
      await Auth.forgotPasswordSubmit(current_email, reset_code, new_password);
      setLoading(false);
      setRequestSuccess(true);
      cookies.remove("email");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.log(error);
      toast.error(error?.message ?? "", {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });
      setLoading(false);
    }
  };

  const renderContext = () => {
    if (loading === false && requestSuccess === true) {
      return <AlterSuccess toTop />;
    } else {
      return (
        <FormResetPassword
          actionOnSubmit={actionOnSubmit}
          title="Reset Password"
          loading={loading}
        />
      );
    }
  };

  return (
    <>
      <Head>
        <title>{"Reset Password"}</title>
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
        {renderContext()}
      </div>
    </>
  );
}

export default withAuth(withLayout(Page, "no_header"), false);
