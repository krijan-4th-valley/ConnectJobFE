import classNames from "classnames";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Skeleton from "react-loading-skeleton";
import "react-multi-carousel/lib/styles.css";
import useListJobOrder from "~/hook/useListJobOrder";
import { getListEntityFiles } from "~/services/getdata";
import { getJobOrderLink } from "~/utils/util";
import SlideJobFairItem from "../SlideJobFairItem";
import styles from "./NowFeature.module.scss";
import { Button } from "react-bootstrap";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import {
  eventFilters,
  foreignStudentinJapanEventFilter,
  japaneseEventFilter,
} from "./constant";

const NowFeature = (props) => {
  const { typeId, myRef } = props;
  const { t } = useTranslation();

  const filters =
    typeId === 0
      ? japaneseEventFilter
      : typeId === 2
      ? foreignStudentinJapanEventFilter
      : eventFilters;

  const count = 10;
  const start = 0;
  const fields = [
    "id",
    "title",
    "customText6",
    "customText19",
    "customText1",
    "customText25",
    "customText24",
    "dateEnd",
  ].toString();

  const { loading, jobs } = useListJobOrder(
    undefined,
    filters,
    [],
    count,
    start,
    fields
  );

  const [files, setFiles] = useState([]);
  const [firstFiles, setFirstFiles] = useState([]);
  const [show, setShow] = useState(false);
  const btnStyle = {
    borderRadius: "20px",
    marginTop: "38px",
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        if (jobs && jobs.length) {
          //lets say we have 10 users and want to load in parallel but 5 at a time
          let fileRequestBuffer = [];
          let fileUrlIndex = 0;
          let allFileData = [];
          [];
          const entityType = "JobOrder";
          const fileType = "[image]image1";
          let jobss = jobs.sort((a, b) =>
            a.customText25 > b.customText25 ? 1 : -1
          );
          for (let i = 0; i < Math.ceil(jobs.length / 4); i++) {
            for (let j = 0; j < 4; j++) {
              const entityId = jobss[fileUrlIndex]?.id;

              fileRequestBuffer.push(
                getListEntityFiles({
                  entityId,
                  entityType,
                  fileType,
                })
              );
              if (fileUrlIndex < jobs.length - 1) {
                fileUrlIndex++;
              } else {
                break;
              }
            }
            // pause outer loop for every 5 requests and when all 5 are done clear the buffer and repeat
            await Promise.all(fileRequestBuffer).then((data) => {
              allFileData.push(...data);
            });
            fileRequestBuffer.splice(0, fileRequestBuffer.length);
            // }
            i === 0 ? setFirstFiles(allFileData) : setFiles(allFileData);
          }
        }
      } catch (error) {
        console.log("Error fetching from Now Feature", error);
      }
    };
    fetchData();
  }, [jobs]);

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
                {jobs
                  .sort((a, b) => (a.customText25 > b.customText25 ? 1 : -1))
                  .slice(0, 4)
                  .map((item, index) => (
                    <SlideJobFairItem
                      key={index}
                      jobOrderId={item.id}
                      location={item.customText1}
                      date={item.dateEnd}
                      title={item.title}
                      image={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/feature/kanagawa_online_fair_top.png`}
                      link={getJobOrderLink(item)}
                      loader={!firstFiles.length}
                      typeIdx={typeId}
                      file={
                        (firstFiles.length &&
                          firstFiles.find(
                            (itemm) => itemm.id["jobId"] === item.id
                          )) ||
                        null
                      }
                    />
                  ))}
                {jobs.length > 4 &&
                  show &&
                  jobs
                    .sort((a, b) => (a.customText25 > b.customText25 ? 1 : -1))
                    .slice(4)
                    .map((item, index) => (
                      <SlideJobFairItem
                        key={index}
                        jobOrderId={item.id}
                        location={item.customText19}
                        date={item.dateEnd}
                        title={item.title}
                        loader={false}
                        image={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/feature/kanagawa_online_fair_top.png`}
                        link={getJobOrderLink(item)}
                        typeIdx={typeId}
                        file={
                          (files.length &&
                            files.find(
                              (itemm) => itemm.id["jobId"] === item.id
                            )) ||
                          null
                        }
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
