import classnames from "classnames";
import { useRouter } from "next/navigation";
import { useMemo } from "react";

import Spinner from "react-bootstrap/Spinner";
import useDateMemo from "~/hook/useDateMemo";
import styles from "./JobFormComplete.module.scss";

function DateMemoSmall(props) {
  const router = useRouter();
  const { job } = props;
  const { order_id } = router.query; // If order_id !== null => Branding event... with checkbox
  if (!job) return null;

  const {
    id,
    customText6,
    customText18,
    customTextBlock4,
    startDate,
    dateEnd,
    customTextBlock2,
  } = job;
  const { loading, dateMemos } = useDateMemo({
    id,
    customText6,
    customText18,
    customTextBlock4,
    startDate,
    dateEnd,
    customTextBlock2,
  });

  const applyOrderIds = useMemo(() => {
    if (order_id) {
      return order_id.split(",");
    } else {
      return [id];
    }
  }, order_id);

  const renderItems = () => {
    let items = [];
    dateMemos.forEach((item, idx) => {
      if (applyOrderIds.includes(item.id)) {
        items.push(
          <div
            key={`dateMemo${idx}`}
            className={classnames(styles.flexWrapper, styles.mt32px)}
          >
            <div className={styles.fixWrapper}>
              <div className={styles.memoContentTextLeft}>{item.date}</div>
            </div>
            <div className={styles.memoContentRightPadding}>
              <div className={styles.paddingWrapper}>
                <div className={styles.memoTextEng}>{``}</div>
                <div className={styles.memoTextJap}>{item.memo}</div>
                <div className={styles.memoTextJap}>{``}</div>
              </div>
            </div>
          </div>
        );
      }
    });
    return items;
  };

  return (
    <div className={styles.jobMemo}>
      <div
        className={classnames(
          styles.flexWrapper,
          styles.border,
          styles.bottom32Px
        )}
      >
        <div className={styles.fixWrapper}>
          <div className={styles.memoTitleTextLeft}>{`Date`}</div>
        </div>
        <div>
          <div className={styles.paddingWrapper}>
            <div className={styles.memoTitleTextRight}>{`Memo`}</div>
          </div>
        </div>
      </div>
      {loading ? (
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        renderItems()
      )}
    </div>
  );
}

export default DateMemoSmall;
