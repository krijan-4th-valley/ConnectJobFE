import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import style from "./style.module.scss";
import classNames from "classnames";

const Selection = () => {
  const highlightId = [1]; // State to track active item
  const supplierData = [
    {
      id: 1,
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj25/selection1.png`,
      text: "詳細はこちら",
      link: "https://job.connectiu.com/job-detail/769?status=promotion&utm_source=JPLP&utm_medium=0413JPLP769&utm_campaign=769",
    },
    {
      id: 2,
      image: ``,
      text: "詳細はこちら",
      link: "",
    },
    {
      id: 3,
      image: ``,
      text: "詳細はこちら",
      link: "",
    },
  ];
  return (
    <div className={classNames(style.selection)}>
      {" "}
      <div className="center_cjj24">
        <div className="center_cjj25">
          <h4 className="cjj25_title_header">Selection Information</h4>
          <h4 className="cjj25_attach">
            留学生を積極的に採用する企業の選考情報！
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
                      highlightId.includes(item.id)
                        ? style.active
                        : style.unactive
                    )}
                  >
                    詳細はこちら
                  </button>
                </a>
              </div>
            </Col>
          );
        })}
        <div
          className={classNames(style.button_group, "center_cjj24")}
          style={{ textAlign: "center", justifyContent: "space-around" }}
        >
          <div>
            <button
              className="cjj24_button"
              onClick={() => {
                window.open(
                  "https://job.connectiu.com/search-job/selection-event&cj-japan?status=promotion&utm_source=JPLP&utm_medium=0413JPLPsele&utm_campaign=sele"
                );
              }}
            >
              選考会の情報一覧
            </button>
            <p>企業の選考会イベントに参加したい方</p>
            <p>こちらをチェック！</p>
          </div>
          <div>
            <button
              className="cjj24_button"
              onClick={() => {
                window.open(
                  "https://job.connectiu.com/search-job/job-list&cj-japan?status=promotion&utm_source=JPLP&utm_medium=0413JPLPjob-&utm_campaign=job-"
                );
              }}
            >
              求人情報一覧
            </button>
            <p>現在募集中の求人情報を見たい方</p>
            <p>こちらをチェック！</p>
          </div>
        </div>
      </Row>
    </div>
  );
};

export default Selection;
