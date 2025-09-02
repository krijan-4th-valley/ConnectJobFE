import React, { useMemo, useState, useEffect, useRef } from "react";
import { Row, Col } from "react-bootstrap";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import style from "./service.module.scss";
import classNames from "classnames";

const Service = () => {
  const [active, setActive] = useState(undefined);
  useEffect(() => {
    setActive(1);
  }, []);

  const responsive = useMemo(() => {
    return {
      xl: {
        breakpoint: { max: 3000, min: 1200 },
        items: 3,
        partialVisibilityGutter: 30,
      },
      lg: {
        breakpoint: { max: 991.98, min: 768 },
        items: 2,
        partialVisibilityGutter: 50,
      },
      md: {
        breakpoint: { max: 767.98, min: 576 },
        items: 1,
        partialVisibilityGutter: 200,
      },
      xs: {
        breakpoint: { max: 575.98, min: 0 },
        items: 1,
        // partialVisibilityGutter: 100,
        partialVisibilityGutter: 74,
      },
    };
  }, []);
  const mobResponsive = useMemo(() => {
    return {
      xl: {
        breakpoint: { max: 3000, min: 1200 },
        items: 4,
        partialVisibilityGutter: 30,
      },
      lg: {
        breakpoint: { max: 991.98, min: 768 },
        items: 1,
        partialVisibilityGutter: 25,
      },
      md: {
        breakpoint: { max: 767.98, min: 576 },
        items: 1,
        partialVisibilityGutter: 20,
      },
      xs: {
        breakpoint: { max: 575.98, min: 0 },
        items: 1,
        // partialVisibilityGutter: 100,
        partialVisibilityGutter: 20,
      },
    };
  }, []);
  const dateData = [
    {
      value: "February 25th (Sat.)",
      id: 3,
    },
    {
      value: "March 4th (Sat.)",
      id: 4,
    },
    {
      value: "March 5th (Sun.)",
      id: 5,
    },
  ];
  const slideData = [
    {
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/image3.gif`,
      textContainer: "​東京開催",
      date: "February 25th",

      text1: "東京周辺在住の留学生向けイベント",
      text2: "留学生積極採用企業に直接会える！繋がれる！",
      text3: "応募締切：2月24日 (金) ~18:00",
      button: {
        text: "ご応募はこちら",
        link: "https://job.connectiu.com/fair-event/5074?status=promotion&utm_source=JPLP&utm_medium=0111JPLP5074&utm_campaign=5074",
        color: "#cb0d0d",
      },
      id: "3",
    },
    {
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/image4.gif`,
      textContainer: "​大阪開催",
      text1: "大阪周辺在住の留学生向けイベント",
      text2: "留学生積極採用企業に直接会える！繋がれる！",
      text3: "応募締切：3月3日 (金) ~18:00",
      date: "March 4th",

      button: {
        text: "ご応募はこちら",
        link: "https://job.connectiu.com/fair-event/5075?status=promotion&utm_source=JPLP&utm_medium=0111JPLP5075&utm_campaign=5075",
        color: "#ffde32",
      },
      id: "4",
    },
    {
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/image5.gif`,
      textContainer: "オンライン",
      text1: "国内最大級の留学生向けJob Fair",
      text2: "留学生積極採用企業に直接会える！繋がれる！",
      text3: "応募締切：3月3日 (金) ~18:00",
      date: "March 5th",

      button: {
        text: "ご応募はこちら",
        link: "https://job.connectiu.com/fair-event/5076?status=promotion&utm_source=JPLP&utm_medium=0111JPLP5076&utm_campaign=5076",
        color: "#ff5c00",
      },
      id: "5",
    },
  ];

  const CustomRightArrow = ({ onClick, ...rest }) => {
    const {
      onMove,
      carouselState: { currentSlide, deviceType },
    } = rest;
    // onMove means if dragging or swiping in progress.
    return (
      <button
        className={classNames(
          style.reactMultiplecarousel__arrow,
          style.reactMultipleCarousel__arrowRight
        )}
        onClick={() => onClick()}
      />
    );
  };

  const CustomLeftArrow = ({ onClick, ...rest }) => {
    const {
      onMove,
      carouselState: { currentSlide, deviceType },
    } = rest;
    // onMove means if dragging or swiping in progress.
    return (
      <button
        className={classNames(
          style.reactMultiplecarousel__arrow,
          style.reactMultipleCarousel__arrowLeft
        )}
        onClick={() => onClick()}
      />
    );
  };
  return (
    <div className={classNames(style.service)}>
      <div className={classNames(style.title)}>
        <h4 className="center_cjj24">Job Fair / 合同企業説明会</h4>
        <p className="center_cjj24">
          留学生を積極的に採用する企業のみが集まる！Connect Job限定イベント
        </p>
      </div>
      <div className={classNames(style.slides)}>
        <Carousel
          responsive={responsive}
          ssr
          infinite
          arrows
          autoPlay={false}
          // autoPlaySpeed={3000}
          centerMode={false}
          partialVisible={true}
          customLeftArrow={<CustomLeftArrow />}
          customRightArrow={<CustomRightArrow />}
          // customLeftArrow={<CustomLeftArrow />}
          // customRightArrow={<CustomRightArrow />}
          // renderButtonGroupOutside={true}
          // deviceType={"all"}
          // autoPlaySpeed={1000}
          // customTransition="all 1s ease-out"
          swipeable
        >
          {dateData.map((item, index) => {
            return (
              <div
                className={
                  active === index + 1
                    ? classNames(style.date, style.active)
                    : classNames(style.date)
                }
                key={index}
                onClick={() => setActive(index + 1)}
              >
                <p>{item?.value}</p>
              </div>
            );
          })}
        </Carousel>
      </div>
      <div className={classNames(style.mobile_slide)}>
        <Carousel
          responsive={mobResponsive}
          ssr
          infinite
          arrows
          autoPlay={false}
          // autoPlaySpeed={3000}
          centerMode={false}
          partialVisible={true}
          customLeftArrow={<CustomLeftArrow />}
          customRightArrow={<CustomRightArrow />}
          // renderButtonGroupOutside={true}
          // deviceType={"all"}
          // autoPlaySpeed={1000}
          // customTransition="all 1s ease-out"
          swipeable
        >
          {slideData.map((item, index) => {
            return (
              <div className={classNames(style.slide_box)}>
                <h4 className={classNames(style.date_mob)}>{item?.date}</h4>
                <br />
                <div className="text_box_cjj24">
                  <p>{item?.textContainer}</p>
                </div>
                <Row>
                  <Col lg={5}>
                    <img src={item?.image}></img>
                  </Col>
                  <Col lg={7} className={classNames(style.slide_text)}>
                    <p className={classNames(style.text_1)}>{item?.text1}</p>
                    <p className={classNames(style.text_2)}>{item?.text2}</p>
                    <p className={classNames(style.text_1)}>{item?.text3}</p>
                    <button
                      className="cjj24_button"
                      onClick={() => {
                        window.open(item?.button?.link);
                      }}
                      src={item?.button?.link}
                      style={{
                        background: item?.button?.color,
                      }}
                    >
                      {item?.button?.text}
                    </button>
                  </Col>
                </Row>
              </div>
            );
          })}
        </Carousel>
      </div>
      <div>
        <div className={classNames(style.slide_box)}>
          {active &&
            slideData.map((item, index) => {
              return (
                <div
                  className={classNames(
                    style.slide_desktop,
                    active - 1 === index ? style.activeSlide : ""
                  )}
                >
                  <div className="text_box_cjj24">
                    <p>{item?.textContainer}</p>
                  </div>
                  <Row>
                    <Col lg={5}>
                      <img
                        src={item?.image}
                        alt={item?.textContainer}
                        placeholder="blur"
                      ></img>
                    </Col>
                    <Col lg={7} className={classNames(style.slide_text)}>
                      <p className={classNames(style.text_1)}>{item?.text1}</p>
                      <p className={classNames(style.text_2)}>{item?.text2}</p>
                      <p className={classNames(style.text_1)}>{item?.text3}</p>
                      <button
                        className="cjj24_button"
                        onClick={() => {
                          window.open(item?.button?.link);
                        }}
                        src={item?.button?.link}
                        style={{
                          background: item?.button?.color,
                        }}
                      >
                        {item?.button?.text}
                      </button>
                    </Col>
                  </Row>
                </div>
              );
            })}

          <div className="text_box_cjj24" style={{ paddingTop: "1rem" }}>
            <p>応募特典</p>
          </div>
          <Row className={classNames(style.bottom_service)}>
            <Col lg={5} className={classNames(style.image)}>
              <img
                src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/image6.gif`}
              />
            </Col>
            <Col lg={7}>
              <p className={classNames(style.texxt)}>
                上記対象イベントにご参加いただいた方の中から抽選で
                <span>100</span>名様にギフト券 <span>3000</span>
                 円分をプレゼント!!
              </p>
              <p className={classNames(style.texxt)}>
                ▶イベント参加数に応じて抽選率UP!!
                たくさん参加して、企業情報もギフト券もGETしよう！
              </p>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default Service;
