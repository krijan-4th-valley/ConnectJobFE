import classNames from "classnames";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { Button } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import Breadcrumbs from "~/components/Breadcrumbs";
import CarouselComponent from "~/components/Carousel";
import CircleWithText from "~/components/CircleWithText";
import Faq from "~/components/Faq/Faq";
import JobCarousel from "~/components/JobCarousel";
import NewLineToBr from "~/components/NewLineToBr";
import NowFeature from "~/components/NowFeature";
import ScrollToSpecificId from "~/components/ScrollToSpecificId";
import { jobEventType } from "~/constant";
import UserContext from "~/context/UserContext";
import { getContentData } from "~/mockup/jobEvent";
import withAuth from "~/utils/withAuth";
import withLayout from "~/utils/withLayout";
import styles from "./JobEventScreen.module.scss";
import FeaturedJobs from "~/components/FeaturedJobs";
import { getTitleAndDescription } from "./constant";
import { newLineBreakData } from "~/utils/util";
// import CalendarView from "~/components/Calendar";
// import moment from "moment";
// import { getJobOrderLink } from "~/utils/util";

const JobEventScreen = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const { type } = router.query;
  const typeIdx = jobEventType.findIndex((element) => element === type);
  const { signedIn } = useContext(UserContext);
  // const [modal, setModal] = useState(false);
  // const [event, setEvent] = useState(undefined);
  // const [click, setClick] = useState(false);
  // const [link, setLink] = useState("");
  const { title, description } = getTitleAndDescription(type);

  const foreignStudentLivingAbroadContent = getContentData(
    "ForeignStudentLivingAbroadContent"
  );
  const foreignStudentInJapanContent = getContentData("ForeignStudentInJapan");
  const japaneseSpeakerContent = getContentData("JapaneseSpeakerContent");
  const MidCareerContent = getContentData("MidCareer");
  const MidCareerHighClassContent = getContentData("MidCareerHighClass");

  const isFresherInJapan =
    typeIdx === 1
      ? foreignStudentLivingAbroadContent
      : typeIdx === 2
        ? foreignStudentInJapanContent
        : typeIdx === 0
          ? japaneseSpeakerContent
          : typeIdx === 3
            ? MidCareerContent
            : MidCareerHighClassContent;

  // Breadcrumbs implementation
  const typeToName = {
    students_worldwide: "Students Worldwide",
    international_student_studying_in_japan: "International Students in Japan",
    japanese_speakers: "日本人・海外大生はこちら",
    "mid-career": "Mid-Career",
    "mid-career-high-class": "Mid-Career High Class",
  };

  const items = [{ name: "Home", path: "/" }, { name: typeToName[type] }];

  // Call data on the basis of type i.e. international_student_studying_in_japan
  const internationalStudentInJapan = getContentData(
    "mockJobEventsInternationalStudyingJapan"
  );
  const studentsWorldwide = getContentData("mockJobEvents");
  const jobJapaneseSpeaker = getContentData("jobEventsJapaneseSpeaker");
  const midCareerCategory = getContentData("MidCareerCategory");
  const midCareerHighClassCategory = getContentData(
    "MidCareerHighClassCategory"
  );

  const eventJobs =
    typeIdx === 1
      ? studentsWorldwide
      : typeIdx === 2
        ? internationalStudentInJapan
        : typeIdx === 0
          ? jobJapaneseSpeaker
          : typeIdx === 3
            ? midCareerCategory
            : midCareerHighClassCategory;

  const renderHead = () => (
    <Head>
      <title>{title}</title>
      <meta
        name="description"
        content={description}
        key={`${title}Description`}
      />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Head>
  );

  return (
    <>
      <ScrollToSpecificId />
      {renderHead()}
      <div
        className={classNames(
          "container-padding",
          styles.sectionJobEventScreen
        )}
        style={{ marginTop: "120px" }}
      >
        <Breadcrumbs items={items} />
        {isFresherInJapan?.topContent && (
          <div className={classNames(styles.containerTop)}>
            {/* -----------------Top Image---------------------------------------- */}
            <img alt="top-image" src={isFresherInJapan.topContent.image} />
            <div className={classNames(styles.textOverlay)}>
              <h4>{newLineBreakData(isFresherInJapan.topContent.title)}</h4>
              <span>
                {newLineBreakData(isFresherInJapan.topContent.subtitle)}
              </span>
              <p>{newLineBreakData(isFresherInJapan.topContent.content)}</p>

              {!signedIn ? (
                <Button>
                  <Link href="/?showModal=signUp">
                    <u>
                      {typeIdx === 0
                        ? t("join_now")
                        : t("sign_up_for_details")}{" "}
                    </u>
                  </Link>
                </Button>
              ) : (
                ""
              )}
            </div>
          </div>
        )}

        {/* --------------------Featured Events---------------------------- */}
        {typeIdx === 2 && <NowFeature typeId={typeIdx} />}
        {typeIdx === 0 && <NowFeature typeId={typeIdx} />}
        {typeIdx === 3 && <FeaturedJobs typeId={typeIdx} />}
        {typeIdx === 4 && <FeaturedJobs typeId={typeIdx} />}

        {/* ------------------------Events & Jobs--------------------------- */}
        <div className={styles.one}>
          <h2>
            {" "}
            {typeIdx === 0 ? (
              <>
                海外大生の就活情報 <br /> 募集中の企業 / イベント
              </>
            ) : typeIdx === 1 ? (
              <NewLineToBr>
                {t(
                  "junior_fresher.foreignStudentLivingAbroadContent.event_jobs.eventTitle"
                )}
              </NewLineToBr>
            ) : typeIdx === 2 ? (
              <NewLineToBr>
                {t(
                  "junior_fresher.foreignStudentLivingInJapan.event_jobs.eventTitle"
                )}
              </NewLineToBr>
            ) : (
              <NewLineToBr>Job Categories</NewLineToBr>
            )}
          </h2>
        </div>
      </div>
      ` `
      <div className={classNames("container-padding", styles.container)}>
        {eventJobs?.event &&
          eventJobs.event.map((data, idx) => (
            <JobCarousel key={`job_carousel_${idx}`} item={data} type={type} />
          ))}
      </div>
      {/* ----------------------benefits of using connect job section---------------------- */}
      <section
        id="benefitsOfUsingConnectJob"
        className={classNames(
          "container-padding",
          styles.sectionJobEventScreen
        )}
      >
        <div className={styles.one}>
          <h2>
            {" "}
            {typeIdx === 0
              ? "Connect Jobを使った就活のメリット"
              : t("benefits_connect_job")}{" "}
          </h2>
        </div>
        <div className={classNames("d-flex w-100", styles.box)}>
          <div className={classNames(styles.rowBox)}>
            {isFresherInJapan?.servicesData &&
              isFresherInJapan.servicesData.map((data, index) => (
                <div
                  className={classNames(
                    "d-flex justify-content-center",
                    styles.imageBox
                  )}
                  key={index}
                >
                  <img
                    alt="free"
                    className={classNames(styles.partialImage)}
                    src={data.images}
                  />
                  <div style={{ padding: "0px 20px" }}>
                    <p>{data.title} </p>
                    <div className={styles.content}>
                      {data.description}
                    </div>{" "}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>
      {/* ----------------------testimonials section--------------------------------------- */}
      <section
        id="testimonials"
        className={classNames(
          "container-padding",
          styles.sectionJobEventScreen
        )}
      >
        {" "}
        <div className={styles.one}>
          <h2>
            {" "}
            {typeIdx === 0 ? (
              "海外大生ユーザーの声"
            ) : (
              <NewLineToBr>{t("testimonials")}</NewLineToBr>
            )}
          </h2>
        </div>
        <CarouselComponent items={isFresherInJapan?.testimonialsData} />
        {typeIdx === 0 ? (
          <div className={classNames(styles.addKagLink)}>
            {" "}
            <a
              href="https://www.kaigaidai.com/tags/?tag=%E5%B0%B1%E6%B4%BB%E4%BD%93%E9%A8%93%E8%AB%87"
              target="_blank"
            >
              海外大生の就活体験談をもっと読む→
            </a>
          </div>
        ) : (
          ""
        )}{" "}
      </section>
      {/* ----------------------------Apply steps section---------------------------------------- */}
      <section
        id="applySteps"
        className={classNames(
          "container-padding apply-section",
          styles.sectionJobEventScreen
        )}
      >
        {" "}
        <div className={styles.one}>
          <h2>
            {" "}
            {typeIdx === 0 ? (
              <>
                今すぐ３ステップで
                <br /> 始めよう
              </>
            ) : (
              <NewLineToBr>{t("start_steps")}</NewLineToBr>
            )}
          </h2>
        </div>
        <CircleWithText data={isFresherInJapan?.applySteps} />
        {!signedIn ? (
          <div className={styles.registerSection}>
            {" "}
            <Link href="/?showModal=signUp">
              {typeIdx === 0 ? t("join_now") : t("sign_up_for_details")}
            </Link>
          </div>
        ) : (
          ""
        )}
      </section>
      {/* ------------------------FAQ section------------------------------------------ */}
      <section
        id="faq"
        className={classNames(
          "container-padding",
          styles.sectionJobEventScreen
        )}
        style={{ marginBottom: "100px" }}
      >
        <Faq fresherSectionData={isFresherInJapan?.faq} isFresher={true} />
      </section>
      {/* ------------------------Calendar------------------------------------------ */}
      {/* {jobs && (
        <section
          id="calendar"
          style={{ marginBottom: "100px" }}
          className={classNames(
            "container-padding",
            styles.sectionJobEventScreen
          )}
        >
          <CalendarView
            jobs={jobs}
            modalView={(e) => {
              setModal(true);
              setEvent(e);
            }}
            click={click}
            setClick={setClick}
          />
        </section>
      )}
      <Modal show={modal} onHide={() => setModal(false)} centered>
        <Modal.Body className="p-4">
          <div class="modal-header">
            <h4 class="modal-title">{event?.title}</h4>
            <button
              type="button"
              class="close"
              data-dismiss="modal"
              aria-label="Close"
              onClick={() => setModal(false)}
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </div>

          <div className="p-2">
            <div
              className="d-flex mt-3"
              style={{ justifyContent: "space-around" }}
            >
              <span>
                <h6 style={{ fontSize: "14px", fontWeight: "bold" }}>
                  Event Location
                </h6>
                <p style={{ fontSize: "13px" }}>{event?.location} </p>
              </span>
              <span>
                <h6 style={{ fontSize: "14px", fontWeight: "bold" }}>
                  Application Deadline
                </h6>
                <p style={{ fontSize: "13px" }}>
                  {moment(event?.endDate)?.format("YYYY-MM-DD")}{" "}
                </p>
              </span>
            </div>

            <hr />
            <div className="d-flex justify-content-center">
              <span>
                <Link href={link}>
                  <Button>View Event</Button>
                </Link>
              </span>
            </div>
          </div>
        </Modal.Body>
      </Modal> */}
    </>
  );
};

const headerType = "overlay";
export default withAuth(withLayout(JobEventScreen, headerType), false);
