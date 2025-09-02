import React, { useCallback, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { Auth } from "aws-amplify";
import { toast } from "react-toastify";

import styles from "./styles.module.scss";
import withLayout from "~/utils/withLayout";
import AlterSuccess from "~/components/ResetPassword/AlterSuccess";
import FormChangePassword from "~/components/ResetPassword/FormChangePassword";
import withAuth from "~/utils/withAuth";

function Page() {
  const [loading, setLoading] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState(false);

  const actionOnSubmit = useCallback(async ({ old_password, new_password }) => {
    setLoading(true);
    try {
      const user = await Auth.currentAuthenticatedUser();
      await Auth.changePassword(user, old_password, new_password);
      setLoading(false);
      setRequestSuccess(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.log("Change password current...", error);
      toast.error(error?.message ?? "", {
        position: toast.POSITION.TOP_RIGHT,
        style: { marginTop: "40px" },
      });
      setLoading(false);
    }
  }, []);

  const renderContent = () => {
    if (loading === false && requestSuccess === true) {
      return <AlterSuccess toSetting />;
    } else {
      return (
        <FormChangePassword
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
        {renderContent()}
      </div>
    </>
  );
}

export default withAuth(withLayout(Page, "no_header"), true);
