import classNames from "classnames";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { BsX } from "react-icons/bs";
import styles from "./TopHeader.module.scss";

const TopHeader = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);

    // Redirect to the search-job page with the search query as a query parameter
    router.push({
      pathname: "/search-job/title",
      query: { q: searchQuery },
    });

    setLoading(false);
  };

  const clearSearch = () => {
    setSearchQuery("");
  };

  return (
    <div className={classNames(styles.topHeaderContainer)}>
      <div className={classNames(styles.topHeader)}>
        <div className={classNames(styles.topImages)}>
          <img
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/46k.png`}
            alt="Icon 46k"
            className={classNames(styles.icon)}
          />
          <img
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/186.png`}
            alt="Icon 186"
            className={classNames(styles.icon)}
          />
        </div>
        <div className={classNames(styles.headerText)}>
          <h2>{t("discover_career")}</h2>
          <p>{t("global_talent")}</p>
        </div>
      </div>

      <div className={classNames(styles.searchContainer)}>
        <form onSubmit={handleSearch} className={classNames(styles.searchForm)}>
          <div className={classNames(styles.searchInputWrapper)}>
            <input
              type="text"
              name="search"
              placeholder={t("Search Jobs by Job Title")}
              className={classNames(styles.searchInput)}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <BsX
                className={classNames(styles.clearIcon)}
                onClick={clearSearch}
              />
            )}
          </div>
          <button
            type="submit"
            className={classNames(styles.searchButton)}
            disabled={loading || !searchQuery.trim()}
          >
            {loading ? t("searching") : t("search")}
          </button>
        </form>
        {error && <p className={classNames(styles.error)}>{error}</p>}
      </div>
    </div>
  );
};

export default TopHeader;
