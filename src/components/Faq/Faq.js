import classNames from "classnames";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import styles from "./Faq.module.scss";

const Faq = (props) => {
  const { fresherSectionData, isFresher } = props;
  const { t, i18n } = useTranslation();
  const accordionData = [
    {
      id: "1",
      title: t("faq.faq1.title"),
      description: t("faq.faq1.description"),
    },
    {
      id: "2",
      title: t("faq.faq2.title"),
      description: t("faq.faq2.description"),
    },
    {
      id: "3",
      title: t("faq.faq3.title"),
      description: t("faq.faq3.description"),
    },
    {
      id: "4",
      title: t("faq.faq4.title"),
      description: t("faq.faq4.description"),
    },
  ];
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section id="faq" className="w-100">
      <div
        id="faq"
        className={classNames(
          "d-flex justify-content-center flex-column w-100",
          styles.sectionBackground
        )}
      >
        <div className={styles.one}>
          <h2>FAQ</h2>
        </div>
        <div className={classNames(styles.accordion)}>
          {isFresher
            ? fresherSectionData?.map((item, index) => (
                <div
                  key={index}
                  className={classNames(`${styles.accordionItem} ${
                    activeIndex === index ? "active" : ""
                  }
              }`)}
                >
                  <div
                    className={classNames(styles.accordionHeader)}
                    onClick={() => toggleAccordion(index)}
                  >
                    {item.title}
                    <span
                      className={classNames(
                        `${styles.arrow} ${
                          activeIndex === index ? styles.up : styles.down
                        }`
                      )}
                    ></span>
                  </div>
                  {activeIndex === index && (
                    <div className={classNames("accordionContent")}>
                      <p
                        dangerouslySetInnerHTML={{
                          __html: item.description.replace(/\n/g, "<br>"),
                        }}
                      />

                      {/* <NewLineToBr> {item.description} </NewLineToBr>
                      </p> */}
                    </div>
                  )}
                </div>
              ))
            : accordionData.map((item, index) => (
                <div
                  key={index}
                  className={classNames(`${styles.accordionItem} ${
                    activeIndex === index ? "active" : ""
                  }
              }`)}
                >
                  <div
                    className={classNames(styles.accordionHeader)}
                    onClick={() => toggleAccordion(index)}
                  >
                    {item.title}
                    <span
                      className={classNames(
                        `${styles.arrow} ${
                          activeIndex === index ? styles.up : styles.down
                        }`
                      )}
                    ></span>
                  </div>
                  {activeIndex === index && (
                    <div className={classNames("accordionContent")}>
                      {item.description.split("\n").map((point, pointIndex) => (
                        <p key={pointIndex}> {point}</p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
