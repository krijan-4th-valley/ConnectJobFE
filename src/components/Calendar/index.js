// import classNames from "classnames";
// import moment from "moment";
// import { Calendar, momentLocalizer } from "react-big-calendar";
// import XDate from "xdate";
// import Toolbar from "./toolbar";
// import styles from "./Calendar.module.scss";

// const CalendarView = ({ jobs, modalView, setClick }) => {
//   const localizer = momentLocalizer(moment);
//   const events = jobs.map((item, index) => {
//     return {
//       id: item.id,
//       title: item.title,
//       location: item.customText1,
//       eventType: item,
//       start: moment(
//         XDate(parseInt(item.startDate)).toString("yyyy-MM-dd")
//       ).toDate(),
//       end: moment(
//         XDate(parseInt(item.dateEnd)).toString("yyyy-MM-dd")
//       ).toDate(),
//     };
//   });

//   return (
//     <section id="calendar" className="w-100">
//       <div
//         id="calendar"
//         className={classNames(
//           "d-flex justify-content-center flex-column w-100",
//           styles.sectionBackground
//         )}
//       >
//         <div className={styles.one}>
//           <h2>Calendar</h2>
//         </div>
//         <div style={{ height: "600px" }}>
//           <Calendar
//             localizer={localizer}
//             events={events}
//             startAccessor="start"
//             endAccessor="end"
//             eventPropGetter={(event) => {
//               const backgroundColor = "#eb501e";
//               return { style: { backgroundColor } };
//             }}
//             onSelectEvent={(e) => {
//               {
//                 modalView(e);
//               }
//               {
//                 setClick(true);
//               }
//             }}
//             components={{ toolbar: Toolbar }}
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CalendarView;
