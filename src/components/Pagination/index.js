import React, { useMemo, useState } from "react";
import Link from "next/link";
import classnames from "classnames";
import queryString from "query-string";

import styles from "./styles.module.scss";
import { useRouter } from "next/navigation";

function Pagination({
  totalItemsCount,
  itemsCountPerPage,
  activePage,
  onChangePage,
  handleItemPerPage,
}) {
  const router = useRouter();
  const { query, pathname } = router;

  const [pageNumberLimit] = useState(5);
  const [maxPageNumberLimit, setMaxPageNumberLimit] = useState(5);
  const [minPageNumberLimit, setMinPageNumberLimit] = useState(0);

  const safeActivePage = Math.min(activePage, totalItemsCount);

  const numPage = useMemo(
    () => Math.ceil(totalItemsCount / itemsCountPerPage),
    [totalItemsCount, itemsCountPerPage]
  );

  const canBackPage = activePage > 1 && activePage;
  const canNextPage = activePage < numPage;

  const handleNextPageRange = (e) => {
    e.preventDefault();
    changePage(Math.min(activePage + 1, numPage));
    if (Math.min(activePage + 1, numPage) > maxPageNumberLimit) {
      setMaxPageNumberLimit(maxPageNumberLimit + pageNumberLimit);
      setMinPageNumberLimit(minPageNumberLimit + pageNumberLimit);
    }
  };
  const handlePrevPageRange = (e) => {
    e.preventDefault();
    changePage(Math.max(1, activePage - 1));
    if (Math.max(1, activePage - 1) % pageNumberLimit === 0) {
      setMaxPageNumberLimit(maxPageNumberLimit - pageNumberLimit);
      setMinPageNumberLimit(minPageNumberLimit - pageNumberLimit);
    }
  };

  const changePage = (page) => {
    onChangePage(page);
  };

  const handleChangeItemPerPage = (e) => {
    handleItemPerPage(e.target.value);
  };

  const pages = [];
  for (let i = 1; i <= numPage; i++) {
    pages.push(i);
  }

  return (
    <div
      className={classnames(
        styles.paginationContent,
        "row justify-content-center"
      )}
    >
      <div className={classnames(styles.boxPagination, "col-12")}>
        <ul className="pagination align-items-center mb-0">
          <li className="page-item">
            <button
              className="btn btn-link p-0 m-0"
              disabled={!canBackPage}
              onClick={handlePrevPageRange}
            >
              <img
                className="page-link"
                src={
                  canBackPage
                    ? `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/icon_arrow_prev.svg`
                    : `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/icon_arrow_prev_disable.svg`
                }
                alt="icon_arrow_prev"
              />
            </button>
          </li>

          {pages.map((page) => {
            const newQuery = { ...query, page: page };
            if (page < maxPageNumberLimit + 1 && page > minPageNumberLimit) {
              return (
                <Link
                  href={`${pathname}?${queryString.stringify(newQuery)}`}
                  key={`?page=${page}`}
                >
                  <li
                    key={`?page=${page}`}
                    className={classnames(
                      "page-item",
                      page === safeActivePage ? "active" : ""
                    )}
                  >
                    <a className="page-link">{page}</a>
                  </li>
                </Link>
              );
            } else {
              return null;
            }
          })}

          <li className="page-item">
            <button
              className="btn btn-link p-0 m-0"
              disabled={!canNextPage}
              onClick={handleNextPageRange}
            >
              <img
                className="page-link"
                src={
                  canNextPage
                    ? `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/icon_arrow_next.svg`
                    : `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/icon_arrow_next_disable.svg`
                }
                alt="icon_arrow_next"
              />
            </button>
          </li>
        </ul>
      </div>
      <div
        className={classnames(
          styles.boxCurrentPage,
          "d-flex flex-row justify-content-center align-items-center"
          // "col-12"
        )}
      >
        <select
          className={classnames("form-control", styles.fieldSelect)}
          onChange={handleChangeItemPerPage}
        >
          <option value="10">10</option>
          <option
            value="25"
            selected={itemsCountPerPage === "25" ? true : false}
          >
            25
          </option>
          <option
            value="50"
            selected={itemsCountPerPage === "50" ? true : false}
          >
            50
          </option>
        </select>
      </div>
    </div>
  );
}

export default Pagination;
