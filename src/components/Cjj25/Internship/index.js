import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import style from "./style.module.scss";
import classNames from "classnames";

const Internship = () => {
  const highlightId = [1]; // State to track active item
  const supplierData = [
    {
      id: 1,
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj25/kawasaki.jpg`,
      text: "詳細はこちら",
      link: "https://job.connectiu.com/job-detail/5596?status=promotion&utm_source=JPLP&utm_medium=0728JPLP5596&utm_campaign=5596",
    },
    {
      id: 2,
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj25/internship1.png`,
      text: "募集終了",
      link: "https://job.connectiu.com/job-detail/5372?status=promotion&utm_source=JPLP&utm_medium=0424JPLP5372&utm_campaign=5372",
    },
    {
      id: 3,
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj25/skylight.jpg`,
      text: "募集終了",
      link: "https://job.connectiu.com/job-detail/5418?status=promotion&utm_source=JPLP&utm_medium=0809JPLP5418&utm_campaign=5418",
    },
  ];
  return (
    <div className={classNames(style.internship)}>
      {" "}
      <div className="center_cjj25">
        <h4 className="cjj25_title_header">Internship Information</h4>
        <h4 className="cjj25_attach">
          留学生を積極的に採用する企業のインターンシップ情報！
        </h4>
      </div>
      <Row className={classNames(style.sup_cards, "center_cjj24")}>
        {supplierData.map((item, index) => {
          return (
            <Col
              className={classNames(style.sup_card)}
              key={index}
              lg={4}
              md={6}
              sm={6}
            >
              <div className={classNames(style.s_image)}>
                <img
                  src={
                    item.image
                      ? item.image
                      : `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj25/comingsoon.jpg`
                  }
                />
              </div>
              <div style={{ textAlign: "center" }}>
                <a href={item.link} target="_blank">
                  <button
                    className={classNames(
                      "cjj24_button",
                      highlightId.includes(item.id)
                        ? style.active
                        : style.unactive
                    )}
                  >
                    {item.text}
                  </button>
                </a>
              </div>
            </Col>
          );
        })}
      </Row>
    </div>
  );
};

export default Internship;
