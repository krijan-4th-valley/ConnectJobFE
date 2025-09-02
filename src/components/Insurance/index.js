// import classNames from "classnames";
// import { useContext } from "react";
// import { Button } from "react-bootstrap";
// import { useTranslation } from "react-i18next";
// import { FaArrowRight } from "react-icons/fa";
// import UserContext from "~/context/UserContext";
// import useListJobOrder from "~/hook/useListJobOrder";
// import { getJobOrderLink } from "~/utils/util";
// import styles from "./Insurance.module.scss";

// const filters = [
//   { key: "customText25", value: null, operation: " IS NOT NULL" },
//   { key: "customText25", value: "hide" },
//   {
//     key: "customText6",
//     value: "TALK_SESSION_EVENT",
//   },
// ];

// const fields = ["id", "customText6", "customText24"].toString();

// const Insurance = () => {
//   const { t } = useTranslation();
//   const { jobs } = useListJobOrder(undefined, filters, [], 1, 0, fields);
//   const talkSessionEvent = jobs?.[0];
//   const link = talkSessionEvent ? getJobOrderLink(talkSessionEvent) : "";
//   const { signedIn } = useContext(UserContext);
//   // static data
//   const data = [
//     {
//       content: {
//         title: t("insurance.content.title"),
//         data: t("insurance.content.data"),
//       },
//     },
//   ];
//   // check whether login or not
//   const handleView = () => {
//     if (!signedIn) {
//       window.location.href = `${link}?&status=promotion`;
//     } else {
//       window.location.href = link;
//     }
//   };

//   return (
//     <section
//       id="nationalityJobEvent"
//       className={`w-100 ${styles.sectionBackground}`}
//     >
//       <div className={styles.one}>
//         <h2> {t("insurance.title")} </h2>
//       </div>
//       <div
//         className="container-fluid"
//         style={{ paddingRight: "0px", paddingLeft: "0px" }}
//       >
//         <section className={classNames(styles.outerContainer, "d-flex")}>
//           <div
//             className={classNames(
//               styles.leftImageContainer,
//               "col-3 col-sm-5 col-md-7 col-lg-7"
//             )}
//           >
//             {" "}
//             <img
//               src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/insurance/landing.jpg`}
//               alt="insurance-landing"
//             />{" "}
//           </div>
//           <div
//             className={classNames(
//               styles.rightContainer,
//               "col-9 col-sm-7 col-md-5 col-lg-5"
//             )}
//             style={{
//               color: "rgb(255, 255, 255)",
//             }}
//           >
//             <div className={styles.boxInner}>
//               {data.map((item, index) => (
//                 <div className={classNames(styles.box)} key={index}>
//                   {item.content.title.split("\n").map((point, pointIndex) => (
//                     <h3 style={{ marginBottom: "0px" }} key={pointIndex}>
//                       {" "}
//                       {point}
//                     </h3>
//                   ))}{" "}
//                   {/* <h3> {item.content.title} </h3> */}
//                   <div>
//                     {item.content.data.split("\n").map((point, pointIndex) => (
//                       <p style={{ marginBottom: "0px" }} key={pointIndex}>
//                         {" "}
//                         {point}
//                       </p>
//                     ))}{" "}
//                   </div>
//                 </div>
//               ))}
//             </div>
//             {/* <Link href={link}> */}
//             <Button onClick={handleView} className={styles.applyButton}>
//               {" "}
//               <span>{t("view_more")} </span>
//               <span className={styles.cardArrow}>
//                 <FaArrowRight />
//               </span>
//             </Button>
//             {/* </Link> */}
//           </div>
//         </section>
//       </div>
//     </section>
//   );
// };

// export default Insurance;
