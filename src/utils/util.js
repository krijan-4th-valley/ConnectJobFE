import styles from "../../src/components/Onboarding/Onboarding.module.scss";

export const timeoutPromise = (seconds) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, seconds * 1000);
  });
};

export const getJobOrderLink = (item) => {
  // return `/search-job?parent_id=${item.id}`;
  console.log("item", item.customText24);
  //TODO anhndt for test purpose
  const fairtypes = {
    "[new grad - japan x foreigner]": "cj-japan",
    "[new grad-abroad x foreigner]": "cj-international",
    "[new grad-abroad x Japanese]": "jp-native",
  };

  try {
    switch (item.customText6) {
      case "Talk Session Job":
      case "Casual Job":
      case "Selection Job":
      case "Fair Job":
      case "Placement Job":
        return `/job-detail/${item.id}`;
      case "CASUAL_EVENT":
        return `/job-detail/${item.id}?ref=${item.customText6}&${
          fairtypes[item.customText24]
        }`;
      case "TALK_SESSION_EVENT":
        return `/job-detail/${item.id}?ref=${item.customText6}&${
          fairtypes[item.customText24]
        }`;
      case "SELECTION_EVENT":
        return `/job-detail/${item.id}?ref=${item.customText6}&${
          fairtypes[item.customText24]
        }`;
      case "FAIR_EVENT":
        return `/fair-event/${item.id}?fairtype=${
          fairtypes[item.customText24]
        }`;

      default:
        return `/job-detail/${item.id}?ref=${item.customText6}`;
    }
  } catch (error) {}
  return `/search-job?parent_id=${item.id}`;
};

// Function to remove big brackets
export const removeBigBrackets = (str) => {
  return str.replace(/\[|\]/g, "");
};
// function to enter new line
export const newLineBreakData = (data) => {
  if (!data) return null;

  const lines = data.split("\n");
  return lines.map((line, index) => (
    <span key={index}>
      {line.replace(/,/g, ", ")}
      {index < lines.length - 1 && <br />}
    </span>
  ));
};

export const sectionName = (it) => {
  // Helper to check for valid childFields and label
  const hasValidChildField = (label) =>
    Array.isArray(it.childFields) &&
    it.childFields.length > 0 &&
    it.childFields[0].label === label;

  let cnt = 0;
  if (cnt === 0) {
    if (hasValidChildField("Name (お名前) \n First Name")) {
      cnt++;
      return <h5 className={styles.categoryLabel}>Personal Information</h5>;
    }
    if (hasValidChildField("School Country (学校所在国)")) {
      cnt++;
      return <h5 className={styles.categoryLabel}>Education</h5>;
    }
    if (hasValidChildField("English Proficiency(英語レベル)")) {
      cnt++;
      return <h5 className={styles.categoryLabel}>Language Level</h5>;
    }
    if (hasValidChildField("Available programming languages")) {
      cnt++;
      return <h5 className={styles.categoryLabel}>Other Skills</h5>;
    }
    if (hasValidChildField("Position(ポジション)")) {
      cnt++;
      return (
        <h5 className={styles.categoryLabel}>
          Work Experience 01 (Current Job)
        </h5>
      );
    }
    if (hasValidChildField("Position")) {
      cnt++;
      return <h5 className={styles.categoryLabel}>Work Experience 02</h5>;
    }
    if (hasValidChildField("Positions")) {
      cnt++;
      return <h5 className={styles.categoryLabel}>Work Experience 03</h5>;
    }
    if (hasValidChildField("Desired Occupation")) {
      cnt++;
      return <h5 className={styles.categoryLabel}>Job Preferences</h5>;
    }
    if (hasValidChildField("Job Search Status")) {
      cnt++;
      return <h5 className={styles.categoryLabel}>Job Search Status</h5>;
    }
  }

  if (it.label === "Mobile Phone（国番号・電話番号）") {
    return <h5 className={styles.categoryLabel}>Contact</h5>;
  }
};

// Clean and format the available_framework field
export const cleanArrayField = (field) => {
  if (Array.isArray(field)) {
    return field.map((item) => {
      // If the item is an object, extract the `value` property
      if (typeof item === "object" && item !== null) {
        return item.value;
      }
      // If the item is a string, remove unwanted characters like [, ], and extra quotes
      return typeof item === "string"
        ? item.replace(/[\[\]"]/g, "").trim()
        : item;
    });
  }
  return [];
};
