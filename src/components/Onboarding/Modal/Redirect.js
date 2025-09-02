import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import { Button } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import UserContext from "~/context/UserContext";

function ModalRedirect({ showOnboardingRedirectModal, handleModalClose }) {
  const { getOnboardingStatus } = useContext(UserContext);
  const router = useRouter();
  const [status, setStatus] = useState("");

  const checkStatus = async () => {
    const temp_status = await getOnboardingStatus();
    setStatus(temp_status);
  };

  checkStatus();
  const handleRedirect = () => {
    if (status !== "") {
      if (!status) {
        router.push({
          pathname: "/select-category",
          query: {
            // choose: "category",
            ref: router.query.ref || undefined, // Ensure ref is only included if it exists
          },
        });
      } else if (status) {
        if (router.query.dormant === "true") {
          router.push({
            pathname: "/select-category",
            query: {
              // choose: "category",
              ref: router.query.ref || undefined, // Ensure ref is only included if it exists
              dormant: true,
            },
          });
        } else {
          window.history.go(-2);
        }
      }
    }
  };

  return (
    <Modal
      show={showOnboardingRedirectModal}
      onHide={handleModalClose}
      style={{ marginTop: "10em" }}
    >
      <Modal.Header style={{ borderBottom: "none" }} closeButton>
        <Modal.Title>Redirect to Onboarding</Modal.Title>
      </Modal.Header>
      <Modal.Body
        style={{
          background: "#fafafa",
        }}
      >
        <div>
          You need to fill up the Onboarding form to Apply the Events/Jobs.
        </div>
      </Modal.Body>
      <Modal.Footer style={{ justifyContent: "center" }}>
        <Button onClick={handleRedirect}>Click here</Button>
      </Modal.Footer>
    </Modal>
  );
}

export default ModalRedirect;
