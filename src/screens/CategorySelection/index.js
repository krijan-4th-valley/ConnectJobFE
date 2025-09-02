import React, { useEffect, useState } from "react";
import styles from "./CategorySelection.module.scss";
import { useRouter } from "next/navigation";

const CategorySelection = ({ isNavigationFromProfile, setContinueClick }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const router = useRouter();

  const handleOptionClick = (option) => {
    setSelectedOption(option);
  };

  useEffect(() => {
    // Save the selected option to localStorage on client side only
    if (selectedOption) {
      localStorage.setItem("categoryValue", selectedOption);
      console.log("Saved selectedOption to localStorage:", selectedOption);
    }
  }, [selectedOption]); // Runs whenever `selectedOption` changes

  const handleContinueClick = () => {
    if (selectedOption) {
      // Navigate to the /onboarding route with the selected option as a query parameter
      if (isNavigationFromProfile) {
        setContinueClick(true);

        router.push(`/profile?path=workexperience`);
      } else {
        router.push(`/onboarding?selected=${selectedOption}`);
      }
    } else {
      alert("Please select a career level before continuing.");
    }
  };

  return (
    <div className={styles.conatinerFull}>
      <span>
        Are you a student (Junior/Fresher) or an experienced professional
        (Mid-Career)?
      </span>
      <div className={styles.container}>
        <div
          className={`${styles.box} ${
            selectedOption === "junior" ? styles.active : ""
          }`}
          onClick={() => handleOptionClick("junior")}
        >
          {" "}
          <p> Junior/Fresher</p>
          <p className={styles.categoryInfo}>(for students)</p>
        </div>
        <div
          className={`${styles.box} ${
            selectedOption === "midcareer" ? styles.active : ""
          }`}
          onClick={() => handleOptionClick("midcareer")}
        >
          {" "}
          <p> Mid-Career</p>
          <p className={styles.categoryInfo}>
            (for full-time employment experience)
          </p>
        </div>
      </div>
      <div className={styles.buttonContinue}>
        <span onClick={handleContinueClick}>Continue</span>
      </div>
    </div>
  );
};

export default CategorySelection;
