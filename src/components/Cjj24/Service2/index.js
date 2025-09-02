import React from "react";
import { Col, Row } from "react-bootstrap";
import style from "./service2.module.scss";
import classNames from "classnames";

const Service2 = () => {
  const cardData = [
    {
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/card1.png`,
      header: "特別選考",
      text: "<p>ES提出・Webテスト受験免除等 <br/>登録者限定の <span>特別選考</span> を掲載 <br/>日本での就活をより効率的に</p>",
    },
    {
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/card2.png`,
      header: "個別サポート",
      text: "<br/><p> 日本就活に精通したコンサルタント<br/>による <span>1対1の個別サポート</span>を通じた<br/>適切な日本就活対策が可能です。</p>",
    },
    {
      image: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/card3.png`,
      header: "完全無料",
      text: "<p>サービス登録/利用は<span>完全無料。</span></br>いつでも・どこでも・何度でも</br> 安心してご利用いただけます。</p>",
    },
  ];
  return (
    <div className={classNames(style.service2)}>
      <Col lg={6} className="center_cjj24">
        <div className={classNames(style.image)}>
          <img
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/cjLogo.png`}
          ></img>
        </div>
        &nbsp;
        <h4 className="cjj24_title_header">の特徴</h4>
      </Col>
      <Row className={classNames(style.cards)}>
        {cardData.map((item, index) => {
          return (
            <Col
              className={
                index === 1
                  ? classNames(style.cardd, style.borderr)
                  : classNames(style.cardd)
              }
              key={index}
              lg={4}
              sm={6}
            >
              <div className={classNames(style.number)}>
                <p>{index + 1}</p>
              </div>
              <div className={classNames(style.title_header)}>
                <h4>{item.header}</h4>
              </div>
              <div className={classNames(style.image)}>
                <img src={item.image}></img>
              </div>
              <div className={classNames(style.text)}>
                <div dangerouslySetInnerHTML={{ __html: item.text }}></div>
              </div>
            </Col>
          );
        })}
      </Row>
      <div className={classNames(style.text_content)}>
        <div className="text_box_cjj24">
          <p>​選考会</p>
        </div>
        <div className={classNames(style.list)}>
          <p className={classNames(style.list1)}>
            Connect
            Job主催の選考会イベントに参加することで、(ES提出・Webテスト受験免除など)
            <br />
            通常とは違う 「特別選考プロセス」で企業の面接に進むことができます。
            <br />
            登録者限定の選考会を通じて、効率的な日本就活を行う事が可能です。
            <br />
          </p>
          <br />
          <p className={classNames(style.list2)}>
            ※応募時の履歴書提出は不要です。各社の応募締切までにアップロードをお願いします。
            <br />
            ※一部企業について、通常の選考プロセスの場合がございます。
            <br />
            ※「特別選考プロセス」は招待枠が埋まり次第、締め切られます。お早めにご応募ください。
            <br />
            ※1学生につき1企業のみなどといった利用制限はございません。ご興味のある企業にはぜひ積極的にご応募ください。
            <br />
            ※選考プロセスは企業ごとに異なるため、各社の応募ページにて選考フローをご確認ください。
          </p>
        </div>
        <div className="text_box_cjj24">
          <p>セミナー / 座談会</p>
        </div>
        <div className={classNames(style.list)}>
          <p className={classNames(style.list1)}>
            元留学生として日本社会で働いている外国籍社員・海外駐在経験のある社員など、皆さんのキャリアのモデルケースとなる先輩が多く参加します。Q&Aを設けたインタラクティブなイベントのため、就職活動に役立つ情報を入手できます。
          </p>
        </div>
      </div>
    </div>
  );
};

export default Service2;
