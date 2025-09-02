import Head from "next/head";
import { useContext, useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import FormMemberData from "~/components/Profile/FormMemberData";
import FormUploadFile from "~/components/Profile/FormUploadFile";
import ModalAlterSaved from "~/components/Profile/ModalAlterSaved";
import ModalAlterUploaded from "~/components/Profile/ModalAlterUploaded";
import ScrollToSpecificId from "~/components/ScrollToSpecificId";
import ProfileContext from "~/context/Profile";
import UserContext from "~/context/UserContext";
import withAuth from "~/utils/withAuth";
import withLayout from "~/utils/withLayout";
import CategorySelection from "../CategorySelection";
import styles from "./styles.module.scss";

const engNotice =
  "\n\n1. You can save only the lastly updated CV per one language in your account.\n2. Please name your file with only your own name. (e.g. John_Smith.pdf)\n*File names can only contain alphabetic characters.";

const jpNotice =
  "\n１. 各言語ごとに一番最後に更新されたファイルのみがアカウントに保存されますのでご注意ください。\n２. ファイル名はご自身のお名前のみでお願いいたします。（例：John_Smith.pdf）\n※ファイル名にはアルファベットのみ使用できます。";

function Page() {
  const { signedIn } = useContext(UserContext);
  const [visibleModal, setVisibleModal] = useState(false);
  const [visibleModalUploaded, setVisibleModalUploaded] = useState(false);
  const [continueClick, setContinueClick] = useState(false); // Track button click state
  const valueContext = {
    setVisibleModal,
    visibleModal,
    setVisibleModalUploaded,
    visibleModalUploaded,
  };
  const { checkStatus, attributes, updateAttributes } = useContext(UserContext);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showModal, setShowModal] = useState(false);
  // State for showing FormMemberData in the modal
  const [showFormModal, setShowFormModal] = useState(false);

  const [isMidCareer, setIsMidCareer] = useState(
    selectedOption === "midcareer" || attributes?.mid_career_candidate === "1"
  );

  // Update isMidCareer whenever selectedOption or attributes change
  useEffect(() => {
    setIsMidCareer(
      selectedOption === "midcareer" || attributes?.mid_career_candidate === "1"
    );
  }, [selectedOption, attributes?.mid_career_candidate]);

  useEffect(() => {
    // Access localStorage only on the client side
    const categoryValue = localStorage.getItem("categoryValue");
    setSelectedOption(categoryValue);
  }, [continueClick]); // Runs only on the client side

  useEffect(() => {
    const checkStatusWithCleanup = async () => {
      try {
        await checkStatus();
      } catch (error) {
        console.error("Error checking status:", error);
      }
    };
    checkStatusWithCleanup();
  }, [checkStatus]);

  const handleToggleChange = () => {
    setShowModal(true); // Show the modal on toggle click
  };

  const confirmToggle = () => {
    const newValue = !isMidCareer;
    setIsMidCareer(newValue);
    setShowFormModal(true); // Show the modal with FormMemberData
    setShowModal(false);
  };

  // Cancel the modal for FormMemberData
  const cancelFormModal = () => {
    setShowFormModal(false); // Close the modal
    setIsMidCareer(false);
  };

  const cancelToggle = () => {
    setShowModal(false); // Close the modal without making changes
  };

  const cvItems = ["EN Resume", "JP Resume"];
  const isCategorySelectionNull =
    attributes?.mid_career_candidate === "" ?? false;

  // toggle function
  const renderToggle = () => {
    const isLoading = Object.keys(attributes || {}).length === 0;
    if (isCategorySelectionNull || isMidCareer) return null;

    return (
      <div className={styles.toggleContainer}>
        {isLoading ? (
          // Skeleton loader for the toggle button
          <div className={styles.toggleSkeleton}>
            <div className={styles.toggleKnobSkeleton} />
          </div>
        ) : (
          // Actual toggle button
          <label className={styles.toggleLabel}>
            <div
              className={`${styles.toggle} ${styles.juniorFresher}`}
              onClick={handleToggleChange}
              style={{
                cursor: "pointer",
                opacity: 1,
              }}
            >
              <div className={styles.toggleKnob} />
            </div>
            <span style={{ paddingLeft: "7px" }}>Junior/Fresher</span>
          </label>
        )}
      </div>
    );
  };

  const renderContent = () => {
    if (!signedIn) return null;

    if (isCategorySelectionNull && !continueClick) {
      return (
        <CategorySelection
          isNavigationFromProfile={true}
          setContinueClick={setContinueClick}
        />
      );
    }

    return (
      <>
        <ScrollToSpecificId />
        <div className="container-padding" style={{ marginBottom: "70px" }}>
          <div className={styles.pageContent}>
            <div className={styles.title}>Profile</div>
            {/* Toggle Button */}
            {renderToggle()}
            {/* ------------Modal Implementation----------- */}
            {showModal && (
              <div style={modalStyles.overlay}>
                <div style={modalStyles.modal}>
                  <div style={modalStyles.header}>
                    <span style={modalStyles.title}>
                      Proceed to Mid-career Registration
                    </span>
                    <button
                      style={modalStyles.closeButton}
                      onClick={cancelToggle}
                    >
                      &times;
                    </button>
                  </div>
                  <p style={modalStyles.message}>
                    Are you sure you wish to proceed with{" "}
                    <b>{isMidCareer ? "Junior/Fresher" : "Mid-Career"} </b>
                    registration?
                    <br />
                    <p style={{ fontSize: "13px ", paddingTop: "8px" }}>
                      {" "}
                      Mid-Career is for those with full time employment
                      experience. If you haven't graduated yet, click Cancel.
                    </p>
                  </p>
                  <p style={modalStyles.note}>
                    Note: Once saved, this action cannot be undone. You will
                    need to contact the support team.
                  </p>
                  <div style={modalStyles.buttonsContainer}>
                    <Button
                      variant="primary"
                      onClick={confirmToggle}
                      style={modalStyles.button}
                    >
                      Confirm
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={cancelToggle}
                      style={modalStyles.button}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            )}
            {/* Modal for Confirm Toggle */}
            {showFormModal && (
              <div style={modalFormStyles.overlay}>
                <div style={modalFormStyles.modal}>
                  <div style={modalFormStyles.header}>
                    <span style={modalFormStyles.title}>
                      Complete the form to advance to Mid-career level.
                    </span>
                    <button
                      style={modalFormStyles.closeButton}
                      onClick={cancelFormModal}
                    >
                      &times;
                    </button>
                  </div>
                  <div>
                    <FormMemberData
                      attributes={attributes}
                      updateAttributes={updateAttributes}
                      isMidCareer={isMidCareer}
                      isFormModal={true}
                      setIsMidCareer={setIsMidCareer}
                      setShowFormModal={setShowFormModal}
                    />
                  </div>
                </div>
              </div>
            )}
            <FormMemberData
              attributes={attributes}
              updateAttributes={updateAttributes}
              isMidCareer={isMidCareer}
              isFormModal={false}
              setIsMidCareer={setIsMidCareer}
              setShowFormModal={setShowFormModal}
            />
            <h2 className={styles.titleGroup}>{"CV upload"}</h2>
            <span className={styles.textNoteBig}>
              {"Important note（重要事項）"}
            </span>
            <span>
              {engNotice.split("\n").map((t, idx) => (
                <span key={idx}>
                  {t}
                  <br />
                </span>
              ))}
              {jpNotice.split("\n").map((t, idx) => (
                <span key={idx}>
                  {t}
                  <br />
                </span>
              ))}
            </span>
            <div className={styles.cvUploadSection}>
              <div className={styles.uploadResume}>
                <div className={styles.cvResume}>English CV</div>
                <FormUploadFile item={cvItems[0]} />
              </div>
              <div className={styles.uploadResume}>
                <div className={styles.cvResume}>Japanese CV</div>
                <FormUploadFile item={cvItems[1]} />
              </div>
            </div>
          </div>
        </div>
        <ModalAlterSaved setShowFormModal={setShowFormModal} />
        <ModalAlterUploaded />
      </>
    );
  };

  return (
    <ProfileContext.Provider value={valueContext}>
      <Head>
        <title>Profile</title>
      </Head>
      {renderContent()}
    </ProfileContext.Provider>
  );
}

export default withAuth(withLayout(Page), true, true);

const modalStyles = {
  overlay: {
    zIndex: 1050, // Ensure this is higher than any conflicting element
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    zIndex: 1100, // Ensure modal content is above the overlay
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    textAlign: "center",
    width: "400px",
    position: "relative",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: "10px",
    borderBottom: "2px solid #f1f1f1",
  },
  title: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#333",
  },
  closeButton: {
    background: "none",
    border: "none",
    fontSize: "24px",
    color: "#888",
    cursor: "pointer",
  },
  message: {
    margin: "20px 0 30px 0",
    fontSize: "18px",
    color: "#555",
  },
  note: {
    margin: "20px 0",
    fontSize: "12px",
    color: "#dc3545",
  },
  buttonsContainer: {
    display: "flex",
    justifyContent: "space-around",
    marginTop: "20px",
  },
  button: {
    width: "45%",
  },
};

const modalFormStyles = {
  overlay: {
    zIndex: 1050, // Ensure this is higher than any conflicting element
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Semi-transparent background
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "auto", // Allows scrolling when content overflows
  },
  modal: {
    zIndex: 1100, // Ensure modal content is above the overlay
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    // textAlign: "center",
    width: "90vw", // Full width
    maxWidth: "100%", // Ensures it doesn't exceed viewport width
    height: "95vh", // Full height
    maxHeight: "100%", // Ensures it doesn't exceed viewport height
    position: "relative",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
    overflowY: "auto", // Scrollable content
    display: "flex",
    flexDirection: "column", // Stack content vertically
    marginTop: "45px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: "10px",
    borderBottom: "2px solid #f1f1f1",
  },
  title: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#333",
  },
  closeButton: {
    background: "none",
    border: "none",
    fontSize: "24px",
    color: "#888",
    cursor: "pointer",
  },
  message: {
    margin: "20px 0",
    fontSize: "16px",
    color: "#555",
  },
  buttonsContainer: {
    display: "flex",
    justifyContent: "space-around",
    marginTop: "20px",
  },
  button: {
    width: "45%",
  },
};
