import classNames from "classnames";
import Error from "next/error";
import Head from "next/head";
import { useRouter } from "next/navigation";
import queryString from "query-string";
import * as R from "ramda";
import React, { useEffect, useMemo, useState, useCallback } from "react";
import { Dropdown } from "react-bootstrap";
import { AiFillFilter } from "react-icons/ai";
import { BsGridFill } from "react-icons/bs";
import { FaList } from "react-icons/fa";
import { useMediaQuery } from "react-responsive";
import Breadcrumbs from "~/components/Breadcrumbs";
import Pagination from "~/components/Pagination";
import ScrollToSpecificId from "~/components/ScrollToSpecificId";
import SearchJobEventTopItem from "~/components/SearchJobEventTopItem";
import SearchJobFilter from "~/components/SearchJobFilter";
import SearchJobItem from "~/components/SearchJobItem";
import useJobOrder from "~/hook/useJobOrder";
import useListJobOrder from "~/hook/useListJobOrder";
import { getContentData } from "~/mockup/jobEvent";
import withAuth from "~/utils/withAuth";
import withLayout from "~/utils/withLayout";
import styles from "./SearchJob.module.scss";
import {
  acceptCategory,
  acceptCategoryBreadcrumb,
  filterKey,
  getEventFilter,
  isJobLevel,
  isPositionCategory,
  isShowEventLocation,
} from "./constant";
import { debounce } from "lodash";
import { getSearchJobs } from "~/services/getdata";

function SearchJob() {
  const router = useRouter();
  const { query: urlQuery, pathname } = router;
  const {
    parent_id,
    page,
    category,
    q: searchQuery,
    p: localSearchParam,
  } = urlQuery;
  const category_event_type = category?.includes("&")
    ? category.slice(0, category.indexOf("&"))
    : category;
  const [dropDownText, setDropdownText] = useState("Sort By");
  const [view, setView] = useState("list");
  const [filter, setFilter] = useState(false);
  const isMobile = useMediaQuery({ maxWidth: 575.98 });
  const [localSearchQuery, setLocalSearchQuery] = useState(
    localSearchParam || ""
  );
  const [searchResults, setSearchResults] = useState(null);

  // Memoized data fetching with default values
  const internationalStudentInJapan = getContentData(
    "mockJobEventsInternationalStudyingJapan"
  );
  const studentsWorldwide = getContentData("mockJobEvents");
  const jobJapaneseSpeaker = getContentData("jobEventsJapaneseSpeaker");

  // Memoized job event based on category
  const jobEvent = useMemo(() => {
    if (!acceptCategory[category]) return null;

    const [, wordsAfterAmpersand] = category.split("&");
    let listJobEvents;

    switch (wordsAfterAmpersand) {
      case "cj-international":
        listJobEvents = studentsWorldwide;
        break;
      case "cj-japan":
        listJobEvents = internationalStudentInJapan;
        break;
      default:
        listJobEvents = jobJapaneseSpeaker;
    }

    return R.find(R.propEq("event_type", category_event_type), listJobEvents);
  }, [
    category,
    category_event_type,
    internationalStudentInJapan,
    jobJapaneseSpeaker,
    studentsWorldwide,
  ]);

  // Memoized category filter
  const categoryFilter = useMemo(() => getEventFilter(category), [category]);

  // Memoized breadcrumb text
  const breadcrumbText = useMemo(
    () => acceptCategoryBreadcrumb[category] || acceptCategory[category],
    [category]
  );

  // Fields for API request
  const fields = useMemo(
    () =>
      [
        "benefits",
        "customText1",
        "customText5",
        "customText6",
        "customText7",
        "customText8",
        "customText9",
        "customText10",
        "customText12",
        "customText13",
        "customText18",
        "customText19",
        "customText20",
        "customText21",
        "customText22",
        "customText23",
        "customText24",
        "customText25",
        "customText40",
        "customTextBlock1",
        "customTextBlock2",
        "customTextBlock3",
        "customTextBlock4",
        "customTextBlock5",
        "dateAdded",
        "dateEnd",
        "description",
        "employmentType",
        "id",
        "isOpen",
        "skills",
        "startDate",
        "title",
        "travelRequirements",
        "salary",
      ].toString(),
    []
  );

  // Fetch parent job order
  const parentJobOrder = useMemo(
    () => (parent_id ? useJobOrder({ id: parent_id, fields }).job : undefined),
    [parent_id, fields]
  );

  // State for filters and jobs
  const [filters, setFilters] = useState(categoryFilter);
  useEffect(() => {
    setFilters(categoryFilter);
  }, [categoryFilter]);

  const { loading, jobs } = useListJobOrder(
    parent_id,
    filters,
    [],
    900,
    0,
    fields,
    category
  );

  // Clean up job data
  const cleanUpData = useCallback((job) => {
    return job.map((item) => {
      const cleanedItem = { ...item };
      filterKey.forEach((key) => {
        if (cleanedItem[key]) {
          cleanedItem[key] = cleanedItem[key]
            .substr(1, cleanedItem[key].length - 2)
            .split(",")
            .map((s) => s.trim());
        }
      });
      return cleanedItem;
    });
  }, []);

  const cleanedUpJobs = useMemo(() => cleanUpData(jobs), [jobs, cleanUpData]);

  // Filtered jobs state
  const [filteredJobs, setFilteredJobs] = useState(cleanedUpJobs);
  useEffect(() => {
    setFilteredJobs(cleanedUpJobs);
  }, [cleanedUpJobs]);

  // Handle search button click
  const handleSearchClick = useCallback(() => {
    const newQuery = { ...urlQuery };

    if (localSearchQuery.trim()) {
      // Update both q (main search) and m (local search) params
      newQuery.q = localSearchQuery;
      newQuery.p = localSearchQuery;
      newQuery.page = 1; // Reset to first page on new search
    } else {
      // Clear only the local search (m param) while keeping q
      delete newQuery.p;
    }

    router.push({
      pathname,
      query: newQuery,
    });
  }, [localSearchQuery, pathname, urlQuery, router]);

  // Clear local search (keep main search)
  const clearLocalSearch = useCallback(() => {
    setLocalSearchQuery("");
    const { p, ...restQuery } = urlQuery;
    router.push({ pathname, query: restQuery });
  }, [pathname, urlQuery, router]);

  // Search effect - only uses q param from URL
  useEffect(() => {
    const performSearch = async () => {
      if (!searchQuery) {
        // If no main search term, reset to original jobs
        setSearchResults(null);
        setFilteredJobs(cleanedUpJobs);
        return;
      }

      try {
        if (category === "title") {
          const data = await getSearchJobs(searchQuery);
          setSearchResults(data?.data?.searchJobOrder || []);
          setFilteredJobs(data?.data?.searchJobOrder || []);
        } else {
          const filtered = cleanedUpJobs.filter((job) =>
            job.title.toLowerCase().includes(searchQuery.toLowerCase())
          );
          setSearchResults(filtered);
          setFilteredJobs(filtered);
        }
      } catch (error) {
        console.error("Error searching jobs:", error);
        const filtered = cleanedUpJobs.filter((job) =>
          job.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setSearchResults(filtered);
        setFilteredJobs(filtered);
      }
    };

    performSearch();
  }, [searchQuery, cleanedUpJobs, category]);

  // Pagination logic
  const [dispayJobs, setDisplayJobs] = useState([]);
  const [itemPerPage, setItemPerPage] = useState(10);

  useEffect(() => {
    const page_active = page ? parseInt(page) : 1;
    setDisplayJobs(
      filteredJobs.slice(
        itemPerPage * (page_active - 1),
        itemPerPage * page_active
      )
    );
  }, [page, filteredJobs, itemPerPage]);

  // Handle page change
  const handlePageChangeBackToOne = useCallback(
    (page) => {
      const newQuery = { ...urlQuery, page };
      router.push(`${pathname}?${queryString.stringify(newQuery)}`);
    },
    [urlQuery, pathname, router]
  );

  // Handle item per page change
  const handleItemPerPage = useCallback(
    (num) => {
      setItemPerPage(num);
      handlePageChangeBackToOne(1);
    },
    [handlePageChangeBackToOne]
  );

  // Filter handler
  const handleChangeFilter = useCallback(
    debounce((filters) => {
      // Use search results if available, otherwise use cleanedUpJobs
      const sourceData = searchResults || cleanedUpJobs;

      if (filters.length === 0) {
        // If no filters are selected, return to search results or original cleaned jobs
        setFilteredJobs(sourceData);
        handlePageChangeBackToOne(1);
        return;
      }

      const filtered = sourceData.filter((job) =>
        filters.every((filter) => {
          if (Array.isArray(filter.value)) {
            return filter.value.some((value) =>
              job[filter.key]?.includes(value)
            );
          }
          return job[filter.key]?.includes(filter.value);
        })
      );
      setFilteredJobs(filtered);
      handlePageChangeBackToOne(1);
    }, 300),
    [cleanedUpJobs, handlePageChangeBackToOne, searchResults]
  );

  // Sort jobs by date
  const sortByDate = useCallback(
    (order) => {
      const sorted = [...filteredJobs].sort((a, b) =>
        order === "ASC" ? a.startDate - b.startDate : b.startDate - a.startDate
      );
      setFilteredJobs(sorted);
    },
    [filteredJobs]
  );

  // Breadcrumb items
  const breadcrumbItems = useMemo(() => {
    const items = [{ name: "Home", path: "/" }];
    if (category?.includes("cj-international")) {
      items.push(
        { name: "Students Worldwide", path: "/job-event/students_worldwide" },
        { name: breadcrumbText }
      );
    } else if (category?.includes("cj-japan")) {
      items.push(
        {
          name: "Foreign students living in Japan",
          path: "/job-event/international_student_studying_in_japan",
        },
        { name: breadcrumbText }
      );
    } else if (category?.includes("jp-native")) {
      items.push(
        {
          name: "日本人・海外大生はこちら",
          path: "/job-event/japanese_speakers",
        },
        { name: breadcrumbText }
      );
    } else if (category_event_type === "mid-career") {
      items.push(
        { name: "Mid Career", path: `/job-event/${category_event_type}` },
        { name: breadcrumbText }
      );
    } else {
      items.push(
        {
          name: "Mid Career High Class",
          path: `/job-event/${category_event_type}`,
        },
        { name: breadcrumbText }
      );
    }
    return items;
  }, [category, breadcrumbText, category_event_type]);

  // Render component
  if (filters.length === 0) {
    return <Error statusCode={404} />;
  }

  return (
    <>
      <Head>
        <title>Connect Job</title>
      </Head>
      <ScrollToSpecificId />
      <div className={classNames("container-padding", styles.container)}>
        {/* Only show breadcrumbs if category is not "title" */}
        {category !== "title" && <Breadcrumbs items={breadcrumbItems} />}
        {/* Search Box */}
        <div className={classNames(styles.searchContainer)}>
          <div className={classNames(styles.searchForm)}>
            <div className={classNames(styles.searchInputWrapper)}>
              <input
                type="text"
                name="search"
                placeholder="Search Jobs by Job Title"
                className={classNames(styles.searchInput)}
                value={localSearchQuery}
                onChange={(e) => setLocalSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearchClick();
                  }
                }}
              />
              {localSearchQuery && (
                <div
                  className={classNames(styles.clearIcon)}
                  onClick={clearLocalSearch}
                >
                  ×
                </div>
              )}
              <button
                type="button"
                className={classNames(styles.searchButton)}
                onClick={handleSearchClick}
              >
                Search
              </button>
            </div>
          </div>
        </div>
        {parentJobOrder && !jobEvent && (
          <SearchJobEventTopItem
            jobOrderId={parentJobOrder.id}
            title={parentJobOrder.title}
            content={parentJobOrder.description.substr(0, 200)}
            image={parentJobOrder.event_image}
            style={styles.imgTop}
          />
        )}
        {jobEvent && (
          <SearchJobEventTopItem
            title={jobEvent.title}
            content={jobEvent.content}
            image={jobEvent.image}
            style={styles.imgTop}
          />
        )}
        <div className={classNames(styles.filter)}>
          <div className="col-4">
            <SearchJobFilter
              positionLevel={isPositionCategory(category)}
              jobLevel={isJobLevel(category)}
              currentResidence={isShowEventLocation(category)}
              onUpdateFilter={handleChangeFilter}
              show={filter}
              filterOff={() => setFilter(false)}
            />
          </div>
          <div className={classNames("col-lg-8 col-md-12 col-sm-12")}>
            <div className={classNames(styles.filterTop)}>
              <div className={classNames(styles.text)}>
                <span>
                  Showing <strong>{dispayJobs.length}</strong> of{" "}
                  <strong>
                    {filteredJobs.length} {searchQuery}{" "}
                  </strong>
                  jobs
                </span>
              </div>
              <div className={classNames(styles.icon)}>
                <Dropdown>
                  <Dropdown.Toggle className={styles.dropdown}>
                    {dropDownText}
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item onClick={() => sortByDate("DSC")}>
                      Oldest
                    </Dropdown.Item>
                    <Dropdown.Item onClick={() => sortByDate("ASC")}>
                      Newest
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
                <BsGridFill
                  className={styles.iconView}
                  style={{ color: view === "grid" && "#eb501e" }}
                  onClick={() => setView("grid")}
                />
                <FaList
                  className={styles.iconView}
                  style={{ color: view === "list" && "#eb501e" }}
                  onClick={() => setView("list")}
                />
                <AiFillFilter
                  style={{ color: filter && "#eb501e" }}
                  className={styles.filterIcon}
                  onClick={() => setFilter(!filter)}
                />
              </div>
            </div>
            <div
              className={classNames(
                view === "grid" && !isMobile && styles.grid
              )}
            >
              {!loading && dispayJobs.length > 0 ? (
                dispayJobs.map((item, idx) => (
                  <SearchJobItem
                    item={item}
                    key={`item_job_${idx}`}
                    category={category}
                    view={isMobile ? "list" : view}
                  />
                ))
              ) : (
                <div className={styles.noJobs}>No Jobs to show!</div>
              )}
              {loading && (
                <div className="w-100 h-100 d-flex flex-row align-items-center justify-content-center">
                  <div className="spinner-border text-primary" role="status">
                    <span className="sr-only">Loading...</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        {filteredJobs.length > 0 && (
          <Pagination
            totalItemsCount={filteredJobs.length}
            itemsCountPerPage={itemPerPage}
            activePage={page ? parseInt(page) : 1}
            onChangePage={handlePageChangeBackToOne}
            handleItemPerPage={handleItemPerPage}
          />
        )}
      </div>
    </>
  );
}

export default withAuth(withLayout(SearchJob), false);
