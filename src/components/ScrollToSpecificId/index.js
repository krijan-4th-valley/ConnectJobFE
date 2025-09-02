import classNames from "classnames";
import { useEffect, useState } from "react";
import { BsFillArrowUpCircleFill } from "react-icons/bs";
import styles from "./ScrollToSpecificId.module.scss"; // Import your SCSS file for styling

const ScrollToSpecificId = () => {
  const [showScroll, setShowScroll] = useState(false);

  // Function to handle the scroll event
  const checkScrollTop = () => {
    if (!showScroll && window.pageYOffset > 400) {
      setShowScroll(true);
    } else if (showScroll && window.pageYOffset <= 400) {
      setShowScroll(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", checkScrollTop);
    return () => {
      window.removeEventListener("scroll", checkScrollTop);
    };
  }, [showScroll]);

  // Function to scroll to the top when the button is clicked
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      {showScroll && (
        <div onClick={scrollToTop}>
          <BsFillArrowUpCircleFill
            className={classNames(styles.scrollTopButton)}
          />
        </div>
      )}
    </div>
  );
};

export default ScrollToSpecificId;
