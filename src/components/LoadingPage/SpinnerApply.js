import React from "react";
import { Spinner } from "react-bootstrap";

const SpinnerApply = (props) => {
  const { isEventImage } = props;
  return (
    <Spinner
      style={{ height: "20px", width: "20px" }}
      animation="border"
      variant="secondary"
    />
  );
};

export default SpinnerApply;
