import React from "react";
import { Col, Row } from "react-bootstrap";
import style from "./otherServices.module.scss";
import classNames from "classnames";

const OtherServices = () => {
  const otherSData = [
    {
      text: "【応募不要】外国籍留学生専任コンサルタントへの個別相談",
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/other1.png`,
      link: "https://job.connectiu.com/job-detail/4623?status=promotion&utm_source=JPLP&utm_medium=0112JPLP4623&utm_campaign=4623",
    },
    {
      text: "【応募必須】Connect Job主催 日本就活対策イベントまとめ",
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/other2.png`,
      link: "https://job.connectiu.com/search-job/casual-event-list&cj-japan?status=promotion&utm_source=JPLP&utm_medium=0112JPLPcasu&utm_campaign=casu",
    },
    {
      text: "【留学生向けコンテンツ】就活に関する情報を配信中！",
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/other3.png`,
      link: "https://media.connectiu.com/post/workinjapan/?status=promotion&utm_source=LP&utm_medium=0112LPinja&utm_campaign=inja",
    },
  ];
  return (
    <div className={classNames(style.other_services)}>
      <div lg={6} className="center_cjj24">
        <div className={classNames(style.image)}>
          <img
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/cjLogo.png`}
          ></img>
        </div>
        &nbsp;
        <h4 className="cjj24_title_header">のその他サービス</h4>
        <p className="cjj24_p_attach">*一部抜粋</p>
      </div>
      <div
        style={{
          padding: "3rem 1rem 1rem 1rem",
          borderRadius: "5px",
        }}
      >
        {otherSData.map((item, index) => {
          return (
            <Row className={classNames(style.text_container)} key={index}>
              <Col lg={5}>
                <div className={classNames(style.image_other)}>
                  <img src={item.image} />
                </div>
              </Col>
              <Col style={{ textAlign: "center" }} lg={7}>
                <p>{item.text}</p>
                <br />
                <button
                  style={{ background: "#ff5c00" }}
                  onClick={() => window.open(item.link)}
                  className="cjj24_button"
                >
                  詳細はこちら
                </button>
              </Col>
            </Row>
          );
        })}
      </div>
    </div>
  );
};

export default OtherServices;
