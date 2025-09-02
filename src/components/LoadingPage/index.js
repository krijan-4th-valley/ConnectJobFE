import React from "react";
import { Spinner } from "react-bootstrap";

const LoadingPage = (props) => {
  const { isEventImage } = props;
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        // height: "80vh",
      }}
    >
      {isEventImage ? (
        <Spinner animation="border" variant="secondary" />
      ) : (
        <Spinner animation="border" variant="primary" />
      )}{" "}
    </div>
  );
};

export default LoadingPage;
