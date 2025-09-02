import axios from "axios";
import classNames from "classnames";
import { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import Slider from "react-slick";
import { toast } from "react-toastify";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import styles from "./styles.module.scss";

const BlogsSlides = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const timeChange = (time) => {
    let date = new Date(time);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const result = year + "年" + month + "月" + day + "日";
    return result;
  };

  useEffect(() => {
    axios
      .get(
        `${process.env.NEXT_PUBLIC_MEDIA_URL}/api/media/v2/posts/category/btob`
      )
      .then((res) => {
        const dateSorted = res?.data?.results?.sort((a, b) => {
          if (a.updated_at > b.updated_at) {
            return -1;
          } else if (a.updated_at < b.updated_at) {
            return 1;
          } else {
            return 0;
          }
        });

        // show recent 5 or all if less than 5 uploaded
        let recent = [];
        if (dateSorted.length >= 5) {
          for (let i = 0; i < 5; i++) {
            recent.push(dateSorted[i]);
          }
        } else {
          for (let i = 0; i < dateSorted.length; i++) {
            recent.push(dateSorted[i]);
          }
        }

        setPosts(recent);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        toast.error("スライドがロードされませんでした", {
          position: toast.POSITION.TOP_RIGHT,
          style: { marginTop: "40px" },
        });
      });
    return () => {
      setLoading(false);
    };
  }, []);

  function NextArrow(props) {
    const { className, style, onClick } = props;
    return (
      <div
        className={classNames(className, styles.arrow)}
        style={{
          ...style,
          display: "block",
          background: "#F17C5C",
          paddingTop: 1 + "px",
        }}
        onClick={onClick}
      />
    );
  }

  function PrevArrow(props) {
    const { className, style, onClick } = props;
    return (
      <div
        className={classNames(className, styles.arrow)}
        style={{
          ...style,
          display: "block",
          background: "#F17C5C",
          paddingTop: 1 + "px",
        }}
        onClick={onClick}
      />
    );
  }

  // for slideshow
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <>
      <link
        rel="stylesheet"
        type="text/css"
        charSet="UTF-8"
        href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"
      />
      <link
        rel="stylesheet"
        type="text/css"
        href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css"
      />
      {/* First row */}
      {loading ? (
        <div>
          <Skeleton height={323} width="100%" />
        </div>
      ) : (
        <Slider {...settings} className={classNames(styles.slidesWrapper)}>
          {posts &&
            posts.map((post, idx) => {
              return (
                <div key={idx} className={classNames(styles.slidesCardWrapper)}>
                  <div className="card shadow p-2 mb-4 bg-white rounded">
                    <a
                      // href={`/for-employers/blogs/detail/${post.id}`}
                      href="https://www.jobbiz.connectiu.com/contents"
                      style={{ textDecoration: "none", color: "inherit" }}
                    >
                      <div className="card-body">
                        <div className="text-center">
                          <img
                            src={
                              post.post_thumbnail_image ||
                              `${process.env.NEXT_PUBLIC_DEF_IMG_URL}/media/static/img/post/7.png`
                            }
                            alt="blog top image"
                            className={classNames(styles.slidesImg)}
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
                              "px-2 py-1",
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
                    </a>
                  </div>
                </div>
              );
            })}
        </Slider>
      )}
    </>
  );
};

export default BlogsSlides;
