import classNames from "classnames";
import { useState } from "react";
import "react-multi-carousel/lib/styles.css";
import NewLineToBr from "../NewLineToBr";
import styles from "./ListJob.module.scss";

// const jobCategories = [
//   "new grad-abroad x Japanese",
//   "new grad-abroad x foreigner",
//   "new grad - japan x foreigner",
// ];

const ListJob = (props) => {
  const { typeIdx } = props;
  const [filters, setFilters] = useState([]);
  const textHead = [
    {
      over: "日本最大級の海外大正規留学生特化型リクルートエージェント",
      under: "",
    },
    {
      over: "A recruiting agent connecting foreign students seeking job in Japan with top companies",
      under:
        "日本就職を目指す世界中の学生とTOP企業を繋ぐリクルートエージェント",
    },
    {
      over: "A Japan's largest recruiting agentspecializing in international students in Japan",
      under: "日本最大級の国内留学生特化型 リクルートエージェント",
    },
  ];

  // const fields = [
  //   "benefits",
  //   "customText1",
  //   "customText6",
  //   "customText7",
  //   "customText8",
  //   "customText9",
  //   "customText10",
  //   "customText12",
  //   "customText13",
  //   "customText18",
  //   "customText19",
  //   "customText20",
  //   "customText21",
  //   "customText22",
  //   "customText23",
  //   "customText24",
  //   "customText25",
  //   "customText40",
  //   "customTextBlock1",
  //   "customTextBlock2",
  //   "customTextBlock3",
  //   "customTextBlock4",
  //   "customTextBlock5",
  //   "dateEnd",
  //   "description",
  //   "employmentType",
  //   "id",
  //   "isOpen",
  //   "skills",
  //   "startDate",
  //   "title",
  //   "travelRequirements",
  //   "salary",
  // ].toString();

  // const { loading, jobs } = useListJobOrder(
  //   undefined,
  //   filters,
  //   [],
  //   10,
  //   0,
  //   fields
  // );

  // useEffect(() => {
  //   setFilters([
  //     { key: "customText24", value: jobCategories[typeIdx] },
  //     { key: "customText7", operation: " IS NOT NULL" },
  //   ]);
  // }, [typeIdx]);

  // const SlideItem = ({ item, index }) => {
  //   const [tags, setTags] = useState([]);
  //   const salary=Intl.NumberFormat().format(item.customTextBlock3 ? parseInt(item.customTextBlock3) : 0);
  //   const salaryUnit = "Yen"

  //   useEffect(() => {
  //     const listTag = [];
  //     // if (item.customText23) {
  //     //   listTag.push(item.customText23);
  //     // }
  //     // if (item.customText20) {
  //     //   listTag.push(item.customText20);
  //     // }
  //     if (item.customText22) {
  //       listTag.push(item.customText22);
  //     }
  //     if (item.customText21) {
  //       listTag.push(item.customText21);
  //     }
  //     if (item.customText40) {
  //       listTag.push(item.customText40);
  //     }
  //     setTags(listTag);
  //   }, [item]);
  //   const { loadingImages, files } = useListEntityFile({
  //     entityId: item.id,
  //     entityType: "JobOrder",
  //     fileType: "[image]company logo",
  //   });
  //   return (
  //     <div
  //       className={classNames(
  //         "d-flex flex-column justify-content-between",
  //         styles.itemBox
  //       )}
  //     >
  //       <JobTag tags={tags} />
  //       <div
  //         className={classNames(
  //           "d-flex flex-row justify-content-center",
  //           styles.logoBox
  //         )}
  //       >
  //         {loadingImages ? (
  //           <Skeleton height={70} width={200} />
  //         ) : (
  //           <img
  //             className={styles.companyLogo}
  //             draggable={false}
  //             src={files?.company_logo ?? ""}
  //             alt={`company_${index}`}
  //           />
  //         )}
  //       </div>
  //       <Link href={`/job-detail/${item.id}`}>
  //         <a>
  //           <div className={styles.content}>{item.title}</div>
  //         </a>
  //       </Link>
  //       <div className={classNames("mt-2", styles.content)}>{`Company: ${
  //         item.customText10 ?? ""
  //       }`}</div>
  //       <div className={classNames("mt-2", styles.content)}>Business type:</div>
  //       <div
  //         className={classNames(
  //           "d-flex align-items-center mt-2",
  //           styles.salary
  //         )}
  //       >
  //         <img
  //           src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/search/salary.svg`}
  //           alt={`company_${index}`}
  //         />
  //         {/* {`${Intl.NumberFormat().format(item.salary)} - 
  //           ${Intl.NumberFormat().format(item.payRate)}`} */}
  //           {`${salary} ${salaryUnit}`}

  //       </div>
  //       <div
  //         className={classNames(
  //           "d-flex align-items-center mt-2",
  //           styles.content
  //         )}
  //       >
  //         <img
  //           src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/search/global.svg`}
  //           alt={`company_${index}`}
  //         />
  //         {item.customText21}
  //       </div>
  //       <div
  //         className={classNames(
  //           "d-flex align-items-center mt-2",
  //           styles.content
  //         )}
  //       >
  //         <img
  //           src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/search/location.svg`}
  //           alt={`company_${index}`}
  //         />
  //         {item.customText19}
  //       </div>
  //     </div>
  //   );
  // };

  // let slides = jobs.map((item, index) => (
  //   <SlideItem key={`slide_item_${index}`} item={item} index={index} />
  // ));

  // const responsive = useMemo(() => {
  //   return {
  //     infinity: {
  //       breakpoint: { max: 3000, min: 1801 },
  //       items: 4,
  //     },
  //     wide: {
  //       breakpoint: { max: 1800, min: 1400 },
  //       items: 3,
  //       partialVisibilityGutter: 100,
  //     },
  //     lg2: {
  //       breakpoint: { max: 1399.98, min: 1200 },
  //       items: 3,
  //       partialVisibilityGutter: 50,
  //     },
  //     lg: {
  //       breakpoint: { max: 1199.98, min: 992 },
  //       items: 2,
  //       partialVisibilityGutter: 100,
  //     },
  //     md2: {
  //       breakpoint: { max: 991.98, min: 900 },
  //       items: 2,
  //       partialVisibilityGutter: 70,
  //     },
  //     md1: {
  //       breakpoint: { max: 899.98, min: 768 },
  //       items: 2,
  //       partialVisibilityGutter: 50,
  //     },
  //     sm2: {
  //       breakpoint: { max: 767.98, min: 610 },
  //       items: 1,
  //       partialVisibilityGutter: 200,
  //     },
  //     sm1: {
  //       breakpoint: { max: 609.98, min: 576 },
  //       items: 1,
  //       partialVisibilityGutter: 150,
  //     },
  //     xs: {
  //       breakpoint: { max: 575.98, min: 0 },
  //       items: 1,
  //       partialVisibilityGutter: 100,
  //     },
  //   };
  // }, []);

  return (
    <section
      id="listJob"
      className={classNames(
        "d-flex flex-column container-padding",
        styles.listJob
      )}
    >
      <div
        className={classNames(
          "d-flex flex-column align-items-center",
          styles.titleBox
        )}
      >
        <div className={styles.over}>
          <NewLineToBr>{textHead[typeIdx].over}</NewLineToBr>
        </div>
        <div className={styles.under}>
          <NewLineToBr>{textHead[typeIdx].under}</NewLineToBr>
        </div>
      </div>
      {/* {loading ? (
        <div className="d-flex justify-content-center">
          <Spinner animation="border" role="status" variant="light">
            <span className="sr-only">Loading...</span>
          </Spinner>
        </div>
      ) : (
        <div className={styles.carouselContainer}>
          <Carousel
            responsive={responsive}
            ssr
            infinite
            arrows={false}
            centerMode={false}
            partialVisible={true}
            renderButtonGroupOutside={true}
            // deviceType={"all"}
            autoPlay={false}
            // autoPlaySpeed={2000}
            // customTransition="all 2s ease-out"
            swipeable
          >
            {slides}
          </Carousel>
        </div>
      )} */}
    </section>
  );
};

export default ListJob;
