import classNames from "classnames";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Skeleton from "react-loading-skeleton";
import "react-multi-carousel/lib/styles.css";
import SlideJobFairItem from "../SlideJobFairItem";
import styles from "./NowFeature.module.scss";
import { Button } from "react-bootstrap";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

const MockData = [
  {
    id: 1,
    title: "Featured Event 1",
    location: "Location 1",
    dateEnd: "2021-01-01",
  },
];

const NowFeature = (props) => {
  const loading = false;
  const show = true;
  const { typeId, myRef } = props;
  const { t } = useTranslation();

  const jobs = MockData;
  const btnStyle = {
    borderRadius: "20px",
    marginTop: "38px",
  };
  return (
    <>
      {jobs?.length ? (
        <section
          ref={myRef}
          id="featured_events"
          className={classNames("d-flex flex-column", styles.nowFeatureBg)}
        >
          <div className={styles.one}>
            {/* {typeId === 0 || typeId === 2 ? (
              <h2> {t("now_featured")} </h2>
            ) : (
              <h2>{t("junior")}</h2>
            )} */}
            <h2>Featured Events</h2>
          </div>
          {loading ? (
            <div>
              <Skeleton height={323} width="100%" />
            </div>
          ) : (
            jobs.length > 0 && (
              <div className={styles.carouselContainer}>
                {jobs?.length > 0 &&
                  jobs?.map((item, index) => (
                    <SlideJobFairItem
                      key={index}
                      jobOrderId={item.id}
                      location={item.location}
                      date={item.dateEnd}
                      title={item.title}
                      image={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/feature/kanagawa_online_fair_top.png`}
                      link={""}
                      loader={false}
                      typeIdx={index}
                      file={null}
                    />
                  ))}
              </div>
            )
          )}
          {!(typeId === 0 || typeId === 2) && (
            <div style={{ textAlign: "center" }}>
              {/* <Link href="/"> View 200+ Jobs </Link> */}
              <Button
                style={btnStyle}
                onClick={() => {
                  setShow(!show);
                }}
              >
                {!show ? t("view_more") : t("view_less")}
                {!show ? (
                  <IoIosArrowDown
                    style={{
                      fontSize: "1.5rem",
                      marginLeft: "5px",
                      marginTop: "-3px",
                    }}
                  />
                ) : (
                  <IoIosArrowUp
                    style={{
                      fontSize: "1.5rem",
                      marginLeft: "5px",
                      marginTop: "-3px",
                    }}
                  />
                )}
              </Button>
            </div>
          )}
        </section>
      ) : (
        ""
      )}
    </>
  );
};

export default NowFeature;
