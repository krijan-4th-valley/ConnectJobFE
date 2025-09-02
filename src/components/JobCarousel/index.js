import classNames from "classnames";
import SlideJobEventItem from "../SlideJobEventItem";
import styles from "./JobCarousel.module.scss";

const JobCarousel = ({ item, type }) => {
  const newGradShortUrls = {
    "jp-native": "japanese_speakers",
    "cj-international": "students_worldwide",
    "cj-japan": "international_student_studying_in_japan",
  };

  const searchType = () => {
    for (const [key, value] of Object.entries(newGradShortUrls)) {
      if (type === value) {
        return key;
      }
    }
  };

  const getJobLink = () => {
    if (type === "mid-career" || type === "mid-career-high-class") {
      return `/search-job/${type}&${item.event_type}`;
    } else {
      return `/search-job/${item.event_type}&${searchType()}`;
    }
  };

  return (
    <section
      id={`section-${item.event_type}`}
      className={classNames(
        styles.jobCarousel,
        item.event_type === "fair-list" && styles.jobFair,
        "d-flex flex-column justify-content-center align-items-center"
      )}
    >
      <div className={classNames("d-flex flex-column justify-content-center", styles.background)}>
        <SlideJobEventItem
          title={item.title}
          content={item.content}
          image={item.image}
          eventType={item.event_type}
          jobLink={`/search-job/job-list&${searchType()}`}
          link={getJobLink()}
        />
      </div>
    </section>
  );
};

export default JobCarousel;
