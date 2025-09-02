import React from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./Connective.module.scss";
import classNames from "classnames";
import Link from "next/link";

const Connective = (props) => {
  const dispatch = useDispatch();

  return (
    <section
      id="connective"
      className={classNames("d-flex flex-row", styles.connective)}
    >
      <div className="flex-1">
        <Link href="https://media.connectiu.com/">
          <a target="_blank">
            <div
              className={classNames(
                "d-flex flex-column justify-content-between",
                styles.item
              )}
            >
              <div>
                <div className={styles.title}>Connect Media</div>
                <div className={styles.subTitle}>ジョブメディア</div>
              </div>
              <div>
                <p>
                  就職活動に役立つコラムを配信中! 迷ったらまずは読んでみよう!
                </p>
                <img
                  alt="media"
                  src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/connective/media.png`}
                />
              </div>
            </div>
          </a>
        </Link>
      </div>
      <div className="flex-1">
        <Link href="https://play.google.com/store/apps/details?id=com.connectiu.connectjobworker">
          <a target="_blank">
            <div
              className={classNames(
                "d-flex flex-column justify-content-between",
                styles.item
              )}
            >
              <div>
                <div className={styles.title}>Support</div>
                <div className={styles.subTitle}>ジョブメディア</div>
              </div>
              <div>
                <p>最初から最後まで一貫したサポートを提供します。</p>
                <img
                  alt="support"
                  src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/connective/support.png`}
                />
              </div>
            </div>
          </a>
        </Link>
      </div>
      <div className="flex-1">
        <Link href="https://support.connectiu.com/hc/en-us/requests/new">
          <a target="_blank">
            <div
              className={classNames(
                "d-flex flex-column justify-content-between",
                styles.item
              )}
            >
              <div>
                <div className={styles.title}>Contact US</div>
                <div className={styles.subTitle}>ジョブメディア</div>
              </div>
              <div>
                <p>サービスに関するお問い合わせはこちら</p>
                <img
                  alt="contact"
                  src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/connective/contact.png`}
                />
              </div>
            </div>
          </a>
        </Link>
      </div>
    </section>
  );
};

export default Connective;
