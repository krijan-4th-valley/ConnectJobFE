// import React, { useMemo } from "react";
// import styles from "./styles.module.scss";
// import classNames from "classnames";
// import Slider from "react-slick";
// import { useMediaQuery } from "react-responsive";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const HiringCompany = ({ myRef }) => {
//   const isTab = useMediaQuery({ maxWidth: 650 });
//   const isMobile = useMediaQuery({ maxWidth: 450 });
//   const companyDetails = [
//     {
//       image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/hiring-company/ADASTRIA.png`,
//     },
//     {
//       image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/hiring-company/HITACHI.jpg`,
//     },

//     {
//       image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/hiring-company/JRE.jpg`,
//     },
//     {
//       image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/hiring-company/JTB.png`,
//     },
//     {
//       image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/partial/mercari.png`,
//     },
//     {
//       image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/hiring-company/NITORI.png`,
//     },
//     {
//       image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/hiring-company/Rakuten.png`,
//     },
//     {
//       image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/hiring-company/sansan.png`,
//     },
//     {
//       image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/hiring-company/SEGA.png`,
//       style: { width: isMobile ? "70px" : isTab ? "90px" : "120px" },
//     },
//   ];

//   const settings = {
//     speed: 5000,
//     autoplay: true,
//     autoplaySpeed: 0,
//     cssEase: "linear",
//     slidesToShow: 6,
//     slidesToScroll: 1,
//     infinite: true,
//     swipeToSlide: true,
//     centerMode: true,
//     focusOnSelect: false,
//     responsive: [
//       {
//         breakpoint: 850,
//         settings: {
//           slidesToShow: 5,
//         },
//       },
//       {
//         breakpoint: 750,
//         settings: {
//           slidesToShow: 4,
//         },
//       },
//       {
//         breakpoint: 550,
//         settings: {
//           slidesToShow: 3,
//         },
//       },
//     ],
//   };
//   return (
//     <div className={classNames(styles.hiringCompany)} ref={myRef}>
//       <div className={styles.one}>
//         <h2>Get Hired From</h2>
//       </div>
//       <Slider {...settings} className={classNames(styles.slider)}>
//         {companyDetails.map((item, index) => (
//           <div key={index} className={classNames(styles.company)}>
//             <img src={item.image} style={item.style && item.style}></img>
//           </div>
//         ))}
//       </Slider>
//     </div>
//   );
// };

// export default HiringCompany;
