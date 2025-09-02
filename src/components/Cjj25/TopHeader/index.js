import React from "react";
import { Row, Col } from "react-bootstrap";
import styles from "./welcome.module.scss";
import classNames from "classnames";

const TopHeader = () => {
  return (
    <div className={classNames(styles.welcome_section)}>
      <Col className={classNames(styles.text_1, "center_cjj24")} lg={12}>
        <p>2024年秋~2025年春 卒業予定</p>
      </Col>
      <Col className={classNames(styles.text_1, "center_cjj24")} lg={12}>
        <p>外国人留学生向け 就職・キャリア情報</p>
      </Col>
      <Col className={classNames(styles.text_2, "center_cjj24")} lg={12}>
        <p>インターンシップ・企業セミナー・本選考 etc.</p>
      </Col>
      <br />
      <Col className={classNames("center_cjj24", styles.box, "mt-3")} lg={12}>
        <div className={classNames("text_box_cjj24")}>
          <p>過去ご紹介企業 </p>
        </div>
        <p className={classNames(styles.text_3)}>
          総合商社、コンサル、不動産、メーカー、IT、自動車
          など様々な業界の有名企業が多数!!{" "}
        </p>
      </Col>
      <Col className={classNames("center_cjj24")} lg={12}>
        <p className={classNames(styles.text_border)}>
          三井物産 / ABeam Consulting / 富士通 / 旭化成 / チームラボ /
          楽天グループ / 富士通 / 日本電信電話（NTT研究所） / 日立ハイテク /
          日立物流ソフトウェア / サイボウズ / チームラボ /
          フロンティア・マネジメント / アビームコンサルティング / 三井物産 /
          日本駐車場開発 / 旭化成 / JSR / パナック / AGC / プロテリアル（旧:
          日立金属株式会社）/ トヨタ紡織 / コンチネンタル・オートモーティブ /
          アークレイ / ジンズ / ニトリホールディングス /
          セガサミーホールディングス / 愛しとーと / アダストリア　etc.
        </p>
      </Col>
      <div className={classNames(styles.image)}>
        <img
          src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj25/cjj2025.png`}
          alt=""
        ></img>
      </div>
    </div>
  );
};

export default TopHeader;
