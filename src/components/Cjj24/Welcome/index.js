import classNames from "classnames";
import Head from "next/head";
import { Col } from "react-bootstrap";
import styles from "./welcome.module.scss";

const Welcome = () => {
  return (
    <>
      <Head>
        {/* --------title------------- */}
        <title>国内外国籍留学生向けイベント</title>
        <meta
          name="description"
          content="楽天 / 富士通 / 三井物産 / 三井不動産 /
          ニトリなど有名企業が多数出展!!"
          key="国内外国籍留学生向けイベントDescription"
        />
        {/* facebook */}
        <meta property="og:title" content="国内外国籍留学生向けイベント<" />
        <meta
          property="og:description"
          content="楽天 / 富士通 / 三井物産 / 三井不動産 /
          ニトリなど有名企業が多数出展!!"
        />

        <meta name="twitter:title" content="国内外国籍留学生向けイベント<" />
        <meta
          name="twitter:description"
          content="楽天 / 富士通 / 三井物産 / 三井不動産 /
          ニトリなど有名企業が多数出展!!"
        />
      </Head>
      <div className={classNames(styles.welcome_section)}>
        <Col className={classNames(styles.text_1, "center_cjj24")} lg={12}>
          <p>【2023年秋~2024年春卒業予定の方向け】</p>
        </Col>
        <Col className={classNames(styles.text_2, "center_cjj24")} lg={12}>
          <p>国内外国籍留学生向けイベント</p>
        </Col>
        <Col className={classNames("center_cjj24", styles.box, "mt-3")} lg={12}>
          <div className={classNames("text_box_cjj24")}>
            <p> 今年度出展企業</p>
          </div>
          <p className={classNames(styles.text_3)}>
            楽天 / 富士通 / 三井物産 / 三井不動産 /
            ニトリなど有名企業が多数出展!!
          </p>
        </Col>
        <Col className={classNames("center_cjj24")} lg={12}>
          <p className={classNames(styles.text_border)}>
            楽天グループ / 富士通 / 日本電信電話（NTT研究所） / 日立ハイテク /
            日立物流ソフトウェア / サイボウズ / チームラボ /
            フロンティア・マネジメント / アビームコンサルティング / 三井物産 /
            三井不動産 / 日本駐車場開発 / 旭化成 / JSR / パナック / AGC /
            プロテリアル（旧: 日立金属株式会社）/ トヨタ紡織 /
            コンチネンタル・オートモーティブ / アークレイ / ジンズ /
            ニトリホールディングス / セガサミーホールディングス / 愛しとーと /
            アダストリア　etc.
          </p>
        </Col>
        <div className={classNames(styles.image)}>
          <img
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cjj24/CJJ2024.gif`}
            alt=""
          ></img>
        </div>
      </div>
    </>
  );
};

export default Welcome;
