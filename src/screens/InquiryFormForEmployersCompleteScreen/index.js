import classNames from "classnames";
import Head from "next/head";
import BlogsSlides from "~/components/BlogsSlidesForEmployers";
import FooterForEmployers from "~/components/FooterForEmployers";
import HeaderForEmployers from "~/components/HeaderForEmployers";
import withAuth from "~/utils/withAuth";
import withLayout from "~/utils/withLayout";
import styles from "./styles.module.scss";

function InquiryFormCompleteForEmployers() {
  return (
    <div>
      <Head>
        <title>{"お問い合わせありがとうございます"}</title>
      </Head>

      <div className={classNames("container-padding")}>
        <HeaderForEmployers headerType={"normal"} />
        <div className={styles.wrapper}>
          <div className={classNames("text-center", styles.title)}>
            お問い合わせありがとうございます
          </div>
          <div className={classNames("text-center", styles.text)}>
            ２営業日以内に担当者よりご入力いただいたメールアドレス宛にご連絡・資料を送付いたします。
            <br />
            それまでの間、弊社スタッフが更新しているブログコンテンツをお楽しみください。
          </div>
          <br />
          <div className={classNames("text-center", styles.comment)}>
            ※同業他社と当社が判断したお客様のお申し込みはご遠慮いただいております。あらかじめご了承ください。
          </div>
          <br />
          <br />
          <p
            className={classNames(
              "text-center",
              "font-weight-bold",
              styles.slidesTitle
            )}
          >
            あわせて読みたい！
          </p>
          <BlogsSlides className="pt-3" />
          <div className="mt-5 text-center">
            <button
              className={classNames("px-2 py-1", styles.slidesToList)}
              // onClick={() => (location.href = "/for-employers/blogs/list")}
              onClick={() =>
                (location.href = `https://www.jobbiz.connectiu.com/contents`)
              }
            >
              記事一覧を見る
            </button>
          </div>

          <br />
          <br />
        </div>
      </div>
      <FooterForEmployers />
    </div>
  );
}

export default withAuth(
  withLayout(InquiryFormCompleteForEmployers, "no_header", "no_footer"),
  false
);
