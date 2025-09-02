import React from "react";

const TruncateWord = ({ text, maxLength }) => {
  if (text.length <= maxLength) {
    return <>{text}</>;
  } else {
    const truncatedText = text.slice(0, maxLength) + "...";
    return <>{truncatedText}</>;
  }
};

export default TruncateWord;
