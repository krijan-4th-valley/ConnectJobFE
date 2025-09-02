import React, { useState, useEffect } from "react";
import classNames from "classnames";
import styles from "./styles.module.scss";
import withLayout from "~/utils/withLayout";
import withAuth from "~/utils/withAuth";
import Head from "next/head";
import { useRouter } from "next/navigation";
import axios from "axios";
import Error from "next/error";
import Spinner from "react-bootstrap/Spinner";
import { toast } from "react-toastify";
import HeaderForEmployers from "~/components/HeaderForEmployers";
import FooterForEmployers from "~/components/FooterForEmployers";
import BlogSlides from "~/components/BlogsSlidesForEmployers";
import BlogsInquiryButton from "~/components/BlogsInquiryButtonForEmployers";

const BlogsDetailForEmployers = () => {
  const router = useRouter();
  const { query } = router;
  const { id } = query;
  const [post, setPost] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(
        `${process.env.NEXT_PUBLIC_MEDIA_URL}/api/media/v2/posts/${router.query.id}`
      )
      .then((res) => {
        if (res.data.category.category_name === "btob") {
          setPost(res.data);
          setLoading(false);
        } else {
          setLoading(false);
          toast.error("The blog post does not exist", {
            position: toast.POSITION.TOP_RIGHT,
            style: { marginTop: "40px" },
          });
        }
      })
      .catch((error) => {
        setLoading(false);
        toast.error("The blog post does not exist", {
          position: toast.POSITION.TOP_RIGHT,
          style: { marginTop: "40px" },
        });
      });
  }, []);

  // Redirect the user to jobbiz blogs content when user entered specific id og blog
  useEffect(() => {
    const desiredRoute = `/for-employers/blogs/detail/${id}`;
    if (window.location.pathname === desiredRoute) {
      // Redirect to the desired URL
      window.location.href = "https://www.jobbiz.connectiu.com/contents";
    }
  }, []);

  return (
    <>
      {loading ? (
        <Head>
          <title>now loading...</title>
        </Head>
      ) : (
        <Head>
          <title>{post.post_title}</title>
        </Head>
      )}

      <div className={classNames("container-padding")}>
        <HeaderForEmployers headerType={"normal"} />
        <div className={styles.blogWrapper}>
          {loading ? (
            <div className={classNames("text-center")}>
              <Spinner animation="border" variant="primary" />
            </div>
          ) : (
            <>
              {post ? (
                <div>
                  <p
                    dangerouslySetInnerHTML={{ __html: post.post_title }}
                    className={classNames(
                      "text-center",
                      "font-weight-bold",
                      styles.blogTitle
                    )}
                  ></p>
                  <br />

                  <div className={classNames("text-center")}>
                    <img
                      src={
                        post.post_banner_image ||
                        post.post_thumbnail_image ||
                        `${process.env.NEXT_PUBLIC_DEF_IMG_URL}/media/static/img/post/7.png`
                      }
                      alt="blog top image"
                      className={styles.blogImgTop}
                    />
                  </div>
                  <br />
                  <br />
                  <p
                    dangerouslySetInnerHTML={{ __html: post?.post_content }}
                    className={styles.blogText}
                  ></p>
                </div>
              ) : (
                <div>
                  <Error statusCode={404} />
                </div>
              )}
              <br />
              <br />
              <BlogsInquiryButton />
              <br />
              <br />
              <div>
                <p
                  className={classNames(
                    "text-center",
                    "font-weight-bold",
                    styles.slidesTitle
                  )}
                >
                  あわせて読みたい！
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
              </div>
            </>
          )}
        </div>
        <br />
        <br />
      </div>
      <FooterForEmployers />
    </>
  );
};

export default withAuth(
  withLayout(BlogsDetailForEmployers, "no_header", "no_footer"),
  false
);
