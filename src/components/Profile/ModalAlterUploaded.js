import React, { useContext } from "react";
import Modal from "react-bootstrap/Modal";
import styles from "./styles.module.scss";
import ProfileContext from "~/context/Profile";

function ModalAlterUploaded() {
  const { visibleModalUploaded, setVisibleModalUploaded } =
    useContext(ProfileContext);

  const handleClose = () => {
    setVisibleModalUploaded(false);
  };

  return (
    <Modal
      show={visibleModalUploaded}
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
        <div className={styles.textSaved}>{"Uploaded"}</div>
      </Modal.Body>
    </Modal>
  );
}

export default ModalAlterUploaded;
