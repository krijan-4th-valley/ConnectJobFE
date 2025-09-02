import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import style from "./style.module.scss";
import classNames from "classnames";

const Seminar = () => {
  const highlightedIds = [1, 2]; 
  const supplierData = [
    {
      id: 1,
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj25/onlineSeminar.jpg`,
      text: "詳細はこちら",
      link: "https://job.connectiu.com/job-detail/4623?status=promotion&utm_source=JPLP&utm_medium=0809JPLP4623&utm_campaign=4623",
    },
    {
      id: 2,
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj25/seminar2.jpg`,
      text: "詳細はこちら",
      link: "https://job.connectiu.com/job-detail/5057?status=promotion&utm_source=JPLP&utm_medium=0606JPLP5057&utm_campaign=5057",
    },
    {
      id: 3,
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj25/seminar3.jpg`,
      text: "募集終了",
      link: "https://job.connectiu.com/job-detail/5459?status=promotion&utm_source=JPLP&utm_medium=0606JPLP5459&utm_c",
    },
  ];
  return (
    <div className={classNames(style.seminar)}>
      {" "}
      <div className="center_cjj24">
        <div className="center_cjj25">
          <h4 className="cjj25_title_header">
            Webinar / Career Counseling / Casual Event
          </h4>
          <h4 className="cjj25_attach">
            日本就職に関するウェビナー、面接対策、 就職活動の相談全般はこちら
          </h4>
        </div>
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
                      highlightedIds.includes(item.id)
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
        <div
          className={classNames(style.button_group, "center_cjj24")}
          style={{ textAlign: "center" }}
        >
          <button
            className="cjj24_button"
            onClick={() => {
              window.open(
                "https://job.connectiu.com/search-job/casual-event-list&cj-japan?status=promotion&utm_source=JPLP&utm_medium=0413JPLPcasu&utm_campaign=casu"
              );
            }}
          >
            Seminar 一覧
          </button>
        </div>
      </Row>
    </div>
  );
};

export default Seminar;
