// import React from "react";

// export default function NewLineToBr(props) {
//   if (!props.children) {
//     return <></>;
//   }

//   const lines = props.children
//     .toString()
//     .split(/\s*,\s*|\n/) // Split by any combination of spaces, commas, and newlines
//     .map((line) => line.trim()); // Trim each line

//   return (
//     <>
//       {lines.map((line, index) => (
//         <React.Fragment key={index}>
//           {line}
//           {index !== lines.length - 1 && <br />}
//         </React.Fragment>
//       ))}
//     </>
//   );
// }
import React from "react";

export default function NewLineToBr(props) {
  if (!props.children) {
    return <></>;
  }

  const lines = props.children
    .toString()
    .split(/\n/) // Split only on newline `\n`
    .map((line) => line.trim()); // Trim each line

  return (
    <>
      {lines.map((line, index) => (
        <React.Fragment key={index}>
          {line}
          {index !== lines.length - 1 && <br />} {/* Add <br> except after the last line */}
        </React.Fragment>
      ))}
    </>
  );
}
