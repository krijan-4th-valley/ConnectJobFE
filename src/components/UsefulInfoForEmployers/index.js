import classNames from "classnames";
import BlogSlides from "~/components/BlogsSlidesForEmployers";
import styles from "./styles.module.scss";

const UsefulInfoForEmployers = () => {
  return (
    <>
      <div className={styles.UsefulInfo}>
        <p
          className={classNames(
            "text-center",
            "font-weight-bold",
            styles.slidesTitle
          )}
        >
          あわせて読みたい！
          <br />
          グローバル人財採用情報
        </p>
        <BlogSlides className="pt-3" />
        <div className="mt-5 text-center">
          <button
            className={classNames("px-2 py-1", styles.slidesToList)}
            onClick={() =>
              // (location.href = "/for-employers/blogs/list")
              (location.href = `https://www.jobbiz.connectiu.com/contents`)
            }
          >
            記事一覧を見る
          </button>
        </div>
        <br />
        <br />
      </div>
    </>
  );
};

export default UsefulInfoForEmployers;
