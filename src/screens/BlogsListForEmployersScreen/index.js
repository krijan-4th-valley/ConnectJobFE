import React, { useState, useEffect } from "react";
import classNames from "classnames";
import styles from "./styles.module.scss";
import withLayout from "~/utils/withLayout";
import withAuth from "~/utils/withAuth";
import Head from "next/head";
import Link from "next/link";
import axios from "axios";
import Spinner from "react-bootstrap/Spinner";
import { useRouter } from "next/navigation";
import queryString from "query-string";
import { toast } from "react-toastify";
import HeaderForEmployers from "~/components/HeaderForEmployers";
import FooterForEmployers from "~/components/FooterForEmployers";
import BlogsInquiryButton from "~/components/BlogsInquiryButtonForEmployers";
import Pagination from "~/components/Pagination";

function BlogsListForEmployers() {
  const [posts, setPosts] = useState([]);
  const [count, setCount] = useState();
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { query, pathname } = router;
  const { page, itemPerPage } = query;

  // this will be used while doing pagination from backend api
  const handleChangePage = (page) => {
    const newQuery = { ...query, page };
    router.push(`${pathname}?${queryString.stringify(newQuery)}`);
  };

  const handleItemPerPage = (num) => {
    const totalPage = Math.ceil(count / num);
    if (totalPage < parseInt(page)) {
      const newQuery = { ...query, page: 1, itemPerPage: num };
      router.push(`${pathname}?${queryString.stringify(newQuery)}`);
    } else {
      const newQuery = { ...query, itemPerPage: num };
      router.push(`${pathname}?${queryString.stringify(newQuery)}`);
    }
  };

  const timeChange = (time) => {
    let date = new Date(time);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const result = year + "年" + month + "月" + day + "日";
    return result;
  };

  useEffect(() => {
    setLoading(true);
    axios
      .get(
        `${
          process.env.NEXT_PUBLIC_MEDIA_URL
        }/api/media/v2/posts/category/btob?page=${page || 1}&page_size=${
          itemPerPage || 10
        }`
      )
      .then((res) => {
        const array = res?.data?.results;
        setCount(res?.data?.count);
        const dateSorted = array.sort((a, b) => {
          if (a.updated_at > b.updated_at) {
            return -1;
          } else if (a.updated_at < b.updated_at) {
            return 1;
          } else {
            return 0;
          }
        });
        setPosts(dateSorted);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
        toast.error("Issue while getting blogs", {
          position: toast.POSITION.TOP_RIGHT,
          style: { marginTop: "40px" },
        });
      });
  }, [page, itemPerPage]);

  // Redirect the user to jobbiz
  useEffect(() => {
    const desiredRoute = `/for-employers/blogs/list`;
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
          <title>{"グローバル人財採用お役立ち情報"}</title>
        </Head>
      )}

      <div className={classNames("container-padding", styles.container)}>
        <HeaderForEmployers headerType={"normal"} />
        <br />
        <div className={classNames("text-center", styles.title)}>
          グローバル人財採用お役立ち情報
        </div>
        {loading ? (
          <div className={classNames("text-center")}>
            <Spinner animation="border" variant="primary" />
          </div>
        ) : (
          <>
            <div className={classNames("row", styles.blogListWrapper)}>
              {loading && <Spinner animation="border" variant="primary" />}
              {!loading &&
                posts &&
                posts.map((post, idx) => {
                  return (
                    <div
                      key={idx}
                      className={classNames(
                        "col-lg-4 col-md-6 col-sm-12",
                        styles.blogCardWrapper
                      )}
                    >
                      <div className="card shadow p-3 mb-5 bg-white rounded">
                        <Link
                          href="https://www.jobbiz.connectiu.com/contents"
                          // href={`/for-employers/blogs/detail/${post.id}`}
                        >
                          <div className="card-body">
                            <div className={classNames("text-center")}>
                              <img
                                src={
                                  post.post_thumbnail_image ||
                                  `${process.env.NEXT_PUBLIC_DEF_IMG_URL}/media/static/img/post/7.png`
                                }
                                alt="blog top image"
                                className={styles.blogImgTop}
                              />
                            </div>
                            <br />
                            <h5 className="card-title font-weight-bold">
                              {post.post_title}
                            </h5>
                            <p>更新日：{timeChange(post.updated_at)}</p>
                            <div className={styles.slidesReadMoreWrapper}>
                              <button
                                className={classNames(
                                  "px-1 py-1",
                                  styles.slidesReadMore
                                )}
                                onClick={() =>
                                  // (location.href = `/for-employers/blogs/detail/${post.id}`)
                                  (location.href = `https://www.jobbiz.connectiu.com/contents`)
                                }
                              >
                                記事を読む
                              </button>
                            </div>
                          </div>
                        </Link>
                      </div>
                    </div>
                  );
                })}
            </div>
            <div className={classNames(styles.paginationWrapper)}>
              <Pagination
                totalItemsCount={count}
                itemsCountPerPage={itemPerPage || 10}
                activePage={page ? parseInt(page) : 1}
                onChangePage={handleChangePage}
                handleItemPerPage={handleItemPerPage}
              />
            </div>
          </>
        )}

        <br />
        <br />
        <BlogsInquiryButton />
      </div>
      <FooterForEmployers />
    </>
  );
}

export default withAuth(
  withLayout(BlogsListForEmployers, "no_header", "no_footer"),
  false
);
