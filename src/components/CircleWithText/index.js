import React, { useEffect, useState } from "react";
import classNames from "classnames";
import styles from "./CircleWithText.module.scss";
import NewLineToBr from "../NewLineToBr";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const CircleWithText = ({ data }) => {
  const [isWindowsGreaterThan875, setIsWindowsGreaterThan875] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsWindowsGreaterThan875(
        window.innerWidth > 875 && window.navigator.platform.startsWith("Win")
      );
    };

    // Add event listener for window resize
    window.addEventListener("resize", handleResize);

    // Initial check on component mount
    handleResize();

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // Empty dependency array ensures that effect runs only once on mount

  // Render the component only if window width is greater than 778 pixels on Windows
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    // autoplay: true,
    // autoplaySpeed: 3000,
  };
  if (!isWindowsGreaterThan875) {
    return (
      <div className={styles.carouselContainer}>
        <Slider className={styles.carouselContainer} {...settings}>
          {data?.map((d, index) => (
            <div className={styles.carouselContainer} key={index}>
              <img
                style={{ margin: "auto" }}
                src={d.image}
                alt={`Slide ${index + 1}`}
              />
              <br />
              <div
                style={{ fontWeight: "bold", textAlign: "center" }}
                className={styles.title}
              >
                <NewLineToBr>{d.applyData}</NewLineToBr>
              </div>
              <br />
              <div
                style={{ textAlign: "center"}}
                className={styles.content}
              >
                {d.description}
              </div>
            </div>
          ))}
        </Slider>
      </div>
    );
  }
  return (
    <div className={classNames(styles.circle)}>
      {data?.map((d, index) => (
        <div key={index}>
          {" "}
          <img src={d.image} alt="apply-steps" />
          <div className={styles.title}>
            <NewLineToBr>{d.applyData}</NewLineToBr>
          </div>
          <div className={styles.content}>
            <NewLineToBr> {d.description}</NewLineToBr>
          </div>
          {index < data.length - 1 && <div className={styles.arrow}>➔</div>}
        </div>
      ))}
    </div>
  );
};

export default CircleWithText;
