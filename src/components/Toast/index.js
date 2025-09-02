import React, { useEffect } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Toast = ({ message, type }) => {
  return (
    <>
      {message
        ? type === "success"
          ? toast.success(message, {
              position: toast.POSITION.TOP_RIGHT,
              style: { marginTop: "40px" },
            })
          : type === "error"
          ? toast.error(message, {
              position: toast.POSITION.TOP_RIGHT,
              style: { marginTop: "40px" },

            })
          : ""
        : ""}
    </>
  ); 
};

export default React.memo(Toast);
