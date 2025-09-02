import classnames from "classnames";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import styles from "../Header/styles.module.scss";
import { useRouter } from "next/navigation";

const Dropdown = ({ title, list, image, customStyle }) => {
  const { t } = useTranslation();
  const [activeMenu, setActiveMenu] = useState(null);
  const router = useRouter();
  const handleMenuClick = (index) => {
    setActiveMenu(activeMenu === index ? null : index);
  };

  const handleSubmenuClick = (link) => {
    setActiveMenu(null);
    if (link === "/?scrollTo=faq") {
      // Handle internal navigation (e.g., scroll to FAQ section)
      router.push(link); // Use Next.js router for internal navigation
    } else {
      window.open(link, "_blank"); // Open external links in a new tab
    }
  };

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      // section.scrollIntoView({ behavior: "smooth" });
      router.push(`/?scrollTo=services`);
    }
  };

  const handleServiceClick = () => {
    if (title === "service") {
      scrollToSection("services");
    }
  };

  const renderSubmenu = (submenu, index) => (
    <div
      className={classnames(
        styles.submenu,
        activeMenu === index ? styles.showSubmenu : ""
      )}
    >
      {submenu.map((item, i) => (
        <div key={i}>
          {item.submenu ? (
            <Dropdown title={item.title} list={item.submenu} />
          ) : (
            <span
              onClick={() => handleSubmenuClick(item.link)}
              className={classnames(styles.dropDownText)}
            >
              {t(`${item.title}`)}
            </span>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className={classnames(styles.dropDownParent)}>
      <span
        className={classnames(styles.btnSignUp, styles.effectUnderline)}
        onClick={() => {
          if (title === "service") {
            handleServiceClick();
          } else {
            handleMenuClick(null);
          }
        }}
      >
        {t(`${title}`)}
      </span>
      <div id="dropDownItem" className={classnames(styles.dropDownItems)}>
        <div className={classnames(styles.triangle)}></div>
        <div className={classnames(styles.dropDownContent)}>
          {list.map((item, i) => (
            <div key={i}>
              {item.submenu ? (
                <div>
                  <div
                    className={classnames(
                      styles.dropDownSubmenu,
                      activeMenu === i ? styles.activemenu : ""
                    )}
                  >
                    <span
                      className={classnames(styles.dropDownText)}
                      onClick={() => handleMenuClick(i)}
                    >
                      {t(`${item.title}`)}
                      <span
                        className={classnames(styles.dropDownIcon, {
                          [styles.rotateIcon]: activeMenu === i,
                        })}
                      >
                        {activeMenu === i ? <FaChevronUp /> : <FaChevronDown />}
                      </span>
                    </span>
                  </div>
                  {renderSubmenu(item.submenu, i)}
                </div>
              ) : (
                <span
                  onClick={() => handleSubmenuClick(item.link)}
                  className={classnames(styles.dropDownText)}
                >
                  {t(`${item.title}`)}
                </span>
              )}
            </div>
          ))}
        </div>
        <div className={classnames(styles.dropDownImage)} style={customStyle}>
          <img
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/${image}`}
            alt={`${title} dropdown`}
          />
        </div>
      </div>
    </div>
  );
};

export default Dropdown;
