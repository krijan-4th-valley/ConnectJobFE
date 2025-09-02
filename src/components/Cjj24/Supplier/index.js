import React from "react";
import { Col, Row } from "react-bootstrap";
import style from "./supplier.module.scss";
import classNames from "classnames";

const Supplier = () => {
  const supplierData = [
    {
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/rakuten.png`,
      text: "詳細はこちら",
      link: "https://job.connectiu.com/job-detail/5314?status=promotion&utm_source=JPLP&utm_medium=0329JPLP5314&utm_campaign=5314",
    },
    {
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/frontier.png`,
      text: "詳細はこちら",
      link: "https://job.connectiu.com/job-detail/5141?status=promotion&utm_source=JPLP&utm_medium=0112JPLP5141&utm_campaign=5141",
    },
    {
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/adas.jpg`,
      text: "詳細はこちら",
      link: "https://job.connectiu.com/job-detail/5121?status=promotion&utm_source=JPLP&utm_medium=0112JPLP5121&utm_campaign=5121",
    },
  ];
  return (
    <div className={classNames(style.supplier)}>
      {" "}
      <div className="center_cjj24">
        <div className={classNames(style.image)}>
          <img
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/cjLogo.png`}
          ></img>
        </div>
        &nbsp;
        <h4 className="cjj24_title_header">主催 個別企業イベント</h4>
        <p className="cjj24_p_attach">*一部抜粋</p>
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
                <img src={item.image} />
              </div>
              <div style={{ textAlign: "center" }}>
                <a href={item.link} target="_blank">
                  <button
                    className="cjj24_button"
                    style={{ background: "#aeafc2" }}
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
          style={{ textAlign: "center" }}
        >
          <button
            className="cjj24_button"
            style={{ background: "#aeafc2" }}
            onClick={() => {
              window.open(
                "https://job.connectiu.com/search-job/selection-event&cj-japan?status=promotion&utm_source=JPLP&utm_medium=0112JPLPsele&utm_campaign=sele"
              );
            }}
          >
            その他の選考会
          </button>
          &nbsp; &nbsp;
          <button
            className="cjj24_button"
            style={{ background: "#aeafc2" }}
            onClick={() => {
              window.open(
                "https://job.connectiu.com/search-job/job-list&cj-japan?status=promotion&utm_source=JPLP&utm_medium=0112JPLPjob-&utm_campaign=job-"
              );
            }}
          >
            その他の求人
          </button>
        </div>
      </Row>
    </div>
  );
};

export default Supplier;
