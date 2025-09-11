import React, { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { confirmSignUp } from "aws-amplify/auth";
import { toast } from "react-toastify";
// Ensure Amplify is configured
import "../../lib/amplify-client";
import cookies from "js-cookie";
import styles from "./styles.module.scss";
import withLayout from "~/utils/withLayout";
import withAuth from "~/utils/withAuth";
import AlertConfirmSuccess from "~/components/ConfirmEmail/AlertConfirmSuccess";
import FormConfirmEmail from "~/components/ConfirmEmail/FormConfirmEmail";

function Page(props) {
  const [loading, setLoading] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState(false);

  const actionOnSubmit = async ({ current_email, code_confirm }) => {
    setLoading(true);
    try {
      const res = await confirmSignUp({
        username: current_email,
        confirmationCode: code_confirm,
      });
      if (res) {
        setLoading(false);
        setRequestSuccess(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
        cookies.remove("email");
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.message ?? "", {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (loading === false && requestSuccess === true) {
      return <AlertConfirmSuccess />;
    } else {
      return (
        <FormConfirmEmail
          actionOnSubmit={actionOnSubmit}
          title="Confirm Email"
          loading={loading}
          code={props?.code}
        />
      );
    }
  };

  return (
    <>
      <Head>
        <title>{"Confirm email"}</title>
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
        {renderContent()}
      </div>
    </>
  );
}

export default withAuth(withLayout(Page, "no_header"), false);
