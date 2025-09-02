import React, { useState, useEffect } from "react";
import styles from "./styles.module.scss";
import classNames from "classnames";
import Link from "next/link";
import axios from "axios";

const GlobalRecruitingForEmployers = () => {
  const [post, setPost] = useState([]);

  return (
    <>
      <div className={classNames("row", styles.globalRecruiting)}>
        <div
          className={classNames(
            "col-md-7",
            "col-lg-7",
            "col-sm-7",
            styles.topMessage
          )}
        >
          <div className={styles.title}>グローバル人財採用とは？</div>
          <div className={styles.description}>
            ITエンジニア、営業、マーケティングなどの職種に就く、
            日本で働きたい世界中の高度外国人財と、
            グローバル思考の強いバイリンガルな日本人をさします。
            <br />
            ここでは、就労Visaやメリットについてのみならず、
            弊社サービスについて簡単にご紹介いたします！
          </div>
          <div className={styles.getStartBox}>
            <Link
              // href={`/for-employers/blogs/detail/${process.env.NEXT_PUBLIC_MEDIA_GLOBAL_RECRUITING_ID}`}
              href={`https://www.jobbiz.connectiu.com/contents`}
            >
              <button
                type="button"
                className={classNames(
                  "btn btn-primary btn-rounded px-4 py-2",
                  styles.btnGetStart
                )}
              >
                <span>詳しく見る</span>
              </button>
            </Link>
          </div>
        </div>
        <div
          className={classNames(
            "col-md-5",
            "col-lg-5",
            "col-sm-5",
            "text-sm-center",
            styles.imageBox
          )}
        >
          <img
            alt="top-image"
            className={classNames(styles.image)}
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/globalrecruiting-foremployers-girl-image.png`}
          />
        </div>
      </div>
    </>
  );
};

export default GlobalRecruitingForEmployers;
