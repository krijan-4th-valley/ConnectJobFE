import React, { useState } from "react";
import Modal from "react-bootstrap/Modal";
import classnames from "classnames";
import Spinner from "react-bootstrap/Spinner";
import { resendSignUpCode } from "aws-amplify/auth";
import cookies from "js-cookie";
// Ensure Amplify is configured
import "../../lib/amplify-client";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { useHeaderStore } from "~/store";

import styles from "./ModalAlterConfirmEmail.module.scss";

function ModalAlterConfirmEmail() {
  const { visibleModalResend, setVisibleModalResend } = useHeaderStore();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleClose = () => {
    setVisibleModalResend(false);
  };

  const handleVerifyCode = async () => {
    if (visibleModalResend) {
      try {
        setLoading(true);
        const email = cookies.get("email");
        await resendSignUpCode({ username: email });
        router.push("/confirm-email");
      } catch (error) {
        setLoading(false);
        setVisibleModalResend(false);
        console.log(error);
        toast.error(error?.message ?? "", {
          position: toast.POSITION.TOP_RIGHT,
          style: { marginTop: "40px" },
        });
      }
    }
  };

  return (
    <Modal
      show={visibleModalResend}
      onHide={handleClose}
      centered
      animation={false}
      contentClassName={styles.modalContentResend}
    >
      <Modal.Title>
        <div className="text-center mb-5">
          {"An account with the given email already exists."}
        </div>
      </Modal.Title>
      <Modal.Body className="p-0">
        {loading ? (
          <div className="text-center">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : (
          <button
            className={classnames("btn", styles.btnBackToEdit)}
            onClick={handleVerifyCode}
          >
            {"Re-send confirm code"}
          </button>
        )}
      </Modal.Body>
    </Modal>
  );
}

export default ModalAlterConfirmEmail;
