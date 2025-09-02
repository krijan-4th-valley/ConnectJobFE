import React from "react";
import { Button, Modal } from "react-bootstrap";

const ConfirmationModal = ({ show, onConfirm, onCancel, title, content }) => {
  if (!show) return null; // Don't render the modal if `show` is false

  return (
    <div style={modalStyles.overlay}>
      <div style={modalStyles.modal}>
        <div style={modalStyles.header}>
          <span style={modalStyles.title}>{title}</span>
          <button style={modalStyles.closeButton} onClick={onCancel}>
            &times;
          </button>
        </div>
        <div style={modalStyles.message}>{content}</div>
        <p style={modalStyles.note}>
          Note: Once saved, this action cannot be undone. You need to contact
          the support team.
        </p>
        <div style={modalStyles.buttonsContainer}>
          <button
            style={{
              ...modalStyles.button,
              backgroundColor: "#eb510e",
              color: "#fff",
            }}
            onClick={onConfirm}
          >
            Confirm
          </button>
          <button
            style={{
              ...modalStyles.button,
              backgroundColor: "#6c757d",
              color: "#fff",
            }}
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;

const modalStyles = {
  overlay: {
    zIndex: 1050, // Ensure this is higher than any conflicting element
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    zIndex: 1100, // Ensure modal content is above the overlay
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    textAlign: "center",
    width: "400px",
    position: "relative",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: "10px",
    borderBottom: "2px solid #f1f1f1",
  },
  title: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#333",
  },
  note: {
    margin: "20px 0",
    fontSize: "12px",
    color: "#dc3545",
    textAlign: "left",
  },
  closeButton: {
    background: "none",
    border: "none",
    fontSize: "24px",
    color: "#888",
    cursor: "pointer",
  },
  message: {
    margin: "20px 0",
    fontSize: "16px",
    color: "#555",
  },
  buttonsContainer: {
    display: "flex",
    justifyContent: "space-around",
    marginTop: "20px",
  },
  button: {
    width: "45%",
    padding: "10px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
