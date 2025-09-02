import classNames from "classnames";
import useListEntityFile from "~/hook/useListEntityFile";
import NewLineToBr from "../NewLineToBr";
import styles from "./SearchJobEventTopItem.module.scss";

const SearchJobEventTopItem = ({ title, content, style, jobOrderId }) => {
  const { files } = jobOrderId
    ? useListEntityFile({
        entityId: jobOrderId,
        entityType: "JobOrder",
        fileType: "[image]image1",
      })
    : { files: [] };

  if (jobOrderId && !files?.image1) return null;
  return (
    <div className={styles.searchJobEventTopItem}>
      <div className={classNames(styles.carouselBg)}>
        <div></div>
        <div className={styles.textHead}>
          <NewLineToBr>{title}</NewLineToBr>
        </div>
        {/* <div className={styles.verticalSeparator}></div> */}
        <div className={styles.content}>
          <NewLineToBr>{content}</NewLineToBr>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default SearchJobEventTopItem;
