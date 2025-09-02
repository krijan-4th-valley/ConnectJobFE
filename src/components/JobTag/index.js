import styles from "./JobTag.module.scss";
import classNames from "classnames";

const JobTag = ({ tags }) => {
  return (
    <div className={classNames("row m-0", styles.row)}>
      {tags &&
        tags.length > 0 &&
        tags.map((tag, index) => (
          <div
            className={classNames(styles.tag, "bg-primary")}
            key={`item_tag_${index}`}
          >
            {tag}
          </div>
        ))}
    </div>
  );
};

export default JobTag;
