// import React, { useState, useEffect } from "react";
// import moment from "moment";
// import { GrNext, GrPrevious } from "react-icons/gr";
// import years from "../../constant/year";

// function RBCToolbar(props) {
//   const { label, date, view, views, onView, onNavigate } = props;
//   const [month, setMonth] = useState("January");
//   const [year, setYear] = useState(moment().format("yyyy"));
//   const mMonth = moment(date).format("MMMM");
//   const mYear = moment(date).format("YYYY");

//   const months = moment.months();
//   useEffect(() => {
//     setMonth(mMonth);
//   }, [mMonth]);
//   useEffect(() => {
//     setYear(mYear);
//   }, [mYear]);
//   const onChange = (event) => {
//     const current = event.target.value;
//     onNavigate("DATE", `${year}-${current}`);
//   };
//   const onChangeYear = (event) => {
//     const current = event.target.value;
//     onNavigate("DATE", `${current}-${month}`);
//   };
//   const goToView = (view) => {
//     onView(view);
//   };

//   const goToBack = () => {
//     onNavigate("PREV");
//   };
//   const goToNext = () => {
//     onNavigate("NEXT");
//   };

//   const goToToday = () => {
//     onNavigate("TODAY");
//   };
//   // const labelStyle = { fontSize: "0.8rem", width: "2rem" };
//   return (
//     <div className="rbc-toolbar">
//       <div className="rbc-btn-group">
//         <span onClick={goToToday} style={{ cursor: "pointer" }}>
//           Go To Today
//         </span>
//       </div>
//       <div className="rbc-toolbar-label">
//         <GrPrevious
//           style={{ fontSize: "1.5rem", marginRight: "1rem", cursor: "pointer" }}
//           onClick={goToBack}
//         />

//         {view === "month" ? (
//           <>
//             <select className="rbc-dropdown" value={month} onChange={onChange}>
//               {months?.map((month) => (
//                 <option
//                   value={month}
//                   className="rbc-dropdown-option" //custom class
//                   key={month}
//                 >
//                   {month}
//                 </option>
//               ))}
//             </select>{" "}
//             <select
//               className="rbc-dropdown"
//               value={year}
//               onChange={onChangeYear}
//             >
//               {years?.map((item) => (
//                 <option
//                   value={item}
//                   className="rbc-dropdown-option" //custom class
//                   key={item}
//                 >
//                   {item}
//                 </option>
//               ))}
//             </select>
//             {/* <span className="rbc-year"> {moment(date).format("YYYY")}</span> */}
//           </>
//         ) : (
//           label
//         )}
//         <GrNext
//           style={{ fontSize: "1.5rem", marginLeft: "1rem", cursor: "pointer" }}
//           onClick={goToNext}
//         />
//       </div>
//       <div className="rbc-btn-group">
//         {views?.map((item) => (
//           <button
//             onClick={() => goToView(item)}
//             key={item}
//             style={{ textTransform: "capitalize" }}
//             className={view === item ? "rbc-active" : ""}
//           >
//             {item}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default RBCToolbar;
