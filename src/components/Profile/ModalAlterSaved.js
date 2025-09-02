import React, { useContext, useEffect } from "react";
import Modal from "react-bootstrap/Modal";
import styles from "./styles.module.scss";
import ProfileContext from "~/context/Profile";

function ModalAlterSaved({ setShowFormModal }) {
  const { visibleModal, setVisibleModal } = useContext(ProfileContext);

  const handleClose = () => {
    setVisibleModal(false);
  };

  useEffect(() => {
    if (visibleModal) {
      setShowFormModal(false);
      const timer = setTimeout(() => {
        setVisibleModal(false);
      }, 2000); // 2 seconds

      return () => clearTimeout(timer); // Cleanup if modal is closed before 5 seconds
    }
  }, [visibleModal, setVisibleModal]);

  return (
    <Modal
      show={visibleModal}
      onHide={handleClose}
      centered
      animation={false}
      contentClassName={styles.modalContent}
    >
      <Modal.Body className="p-0">
        <div className="text-center">
          <img
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/icon_tick.svg`}
            alt="icon_tick"
            className={styles.imgTick}
          />
        </div>
        <div className={styles.textSaved}>{"Saved"}</div>
      </Modal.Body>
    </Modal>
  );
}

export default ModalAlterSaved;
