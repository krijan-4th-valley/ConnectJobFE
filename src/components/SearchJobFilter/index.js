import React, { useEffect, useMemo, useRef, useState } from "react";
import classNames from "classnames";
import * as R from "ramda";
import styles from "./SearchJobFilter.module.scss";
import SearchJobFilterItem from "./item";
import { Button } from "react-bootstrap";

function SearchJobFilter(props) {
  // let filters = useRef([]).current;
  const {
    positionLevel,
    jobLevel,
    currentResidence,
    onUpdateFilter,
    show,
    filterOff,
  } = props;
  const [filters, setFilters] = useState([]);
  console.log("SearchJobFilter... filters", filters);
  const [display, setDisplay] = useState(false);
  let [filterDatas, setFilterDatas] = useState(() => {
    //title.name should mapping with "Bullhorn Backend Field Name" https://docs.google.com/spreadsheets/d/1B9o0kl0-u0SNoCV6tOTHwQTUQfNarAE-AcYxsuyiSnI/edit#gid=1809744564
    let filters = [];
    // Common Filters (Language and Interview venue)
    filters.push({
      title: {
        label: "Language",
        name: "customText22",
      },
      filters: [
        { label: "Japanese", name: "Japanese", checked: false },
        { label: "English", name: "English", checked: false },
      ],
    });
    filters.push({
      title: {
        label: "Interview venue",
        name: "customText21",
      },
      filters: [
        { label: "Online", name: "Online", checked: false },
        { label: "Offline", name: "Offline", checked: false },
      ],
    });
    if (jobLevel) {
      filters.push({
        title: {
          label: "Job level",
          name: "customText23",
        },
        filters: [
          { label: "New Grads", name: "New Grad", checked: false },
          { label: "Mid Career", name: "Mid Career", checked: false },
          { label: "Mid Career High Class", name: "Mid Career High Class" },
          //{ label: "Above manage", name: "above Manager" },
        ],
      });
    }
    if (positionLevel) {
      filters.push({
        title: {
          label: "Position",
          name: "customText20",
        },
        filters: [
          { label: "Business", name: "Business", checked: false },
          { label: "Engineer", name: "Engineer", checked: false },
        ],
      });
    }
    if (currentResidence) {
      filters.push({
        title: {
          label: "Place you live",
          name: "customText40",
        },
        filters: [
          { label: "East Asia", name: "East Asia", checked: false },
          { label: "Southeast Asia", name: "Southeast Asia", checked: false },
          { label: "South Asia", name: "South Asia", checked: false },
          { label: "Europe", name: "Europe", checked: false },
          { label: "North America", name: "North America", checked: false },
          { label: "Oceania", name: "Oceania", checked: false },
          // { label: "Japan", name: "Japan", checked: false },
          { label: "Other", name: "Other", checked: false },
        ],
      });
    }

    return filters;
  }, [positionLevel, jobLevel, currentResidence]);

  const handleChange = ({ name, checked, title }) => {
    let currentFilters = [...filters];
    const data = { key: title.name, value: name };

    setFilterDatas((fd) => {
      let filterOptions = JSON.parse(JSON.stringify(fd));

      let tempArray = filterOptions.map((fo) => {
        if (fo.title.name === title.name) {
          fo.filters = fo.filters.map((f) => {
            if (f.name === name) {
              f = { label: name, name: name, checked: checked };
            }
            return f;
          });
        }
        return fo;
      });
      return tempArray;
    });

    const compareName = R.propEq("value", data.value);
    const compareKey = R.propEq("key", data.key);
    const index = R.findIndex(compareName, currentFilters);
    const indexKey = R.findIndex(compareKey, currentFilters);
    // console.log("SearchJobFilter... handleChange", {
    //   name,
    //   checked,
    //   title,
    //   index,
    //   beforeFilter: currentFilters,
    // });
    if (checked) index < 0 && currentFilters.push(data);
    else {
      if (indexKey >= 0) {
        const currentFiltersValue = currentFilters[indexKey].value;
        console.log({ currentFiltersValue });
        if (Array.isArray(currentFiltersValue)) {
          console.log(data.value);
          let valueRemoveIdx = currentFiltersValue.findIndex((value) => {
            return value === data.value;
          });
          currentFiltersValue.splice(valueRemoveIdx, 1);
          if (currentFiltersValue.length >= 2) {
            currentFilters[indexKey].value = currentFiltersValue;
          } else {
            currentFilters[indexKey].value = currentFiltersValue[0];
          }
        } else {
          currentFilters = R.reject(compareKey, currentFilters);
        }
      }
      console.log({ currentFilters });
    }
    console.log("SearchJobFilter... handleChange", currentFilters);
    // Group all filter data by key .....
    let filterDatas = [];
    currentFilters.forEach((filter) => {
      const index = R.findIndex(R.propEq("key", filter.key), filterDatas);
      // console.log("SearchJobFilter... handleChange", {index});
      if (index < 0) {
        filterDatas.push(filter);
      } else {
        // console.log("SearchJobFilter... handleChange", {filter, filterDatas})
        let data = [filter.value].concat(filterDatas[index].value);
        // console.log("SearchJobFilter... handleChange", {data});
        filterDatas[index].value = data;
      }
    });
    // console.log("SearchJobFilter... handleChange", {filterDatas});
    setFilters([...filterDatas]);
  };

  const handleClearFilters = () => {
    setFilterDatas(() => {
      let filters = [];
      // Common Filters (Language and Interview venue)
      filters.push({
        title: {
          label: "Language",
          name: "customText22",
        },
        filters: [
          { label: "Japanese", name: "Japanese", checked: false },
          { label: "English", name: "English", checked: false },
        ],
      });
      filters.push({
        title: {
          label: "Interview venue",
          name: "customText21",
        },
        filters: [
          { label: "Online", name: "Online", checked: false },
          { label: "Offline", name: "Offline", checked: false },
        ],
      });
      if (jobLevel) {
        filters.push({
          title: {
            label: "Job level",
            name: "customText23",
          },
          filters: [
            { label: "New Grads", name: "New Grad", checked: false },
            { label: "Mid Career", name: "Mid Career", checked: false },
            //{ label: "Manager", name: "Manager" },
            //{ label: "Above manage", name: "above Manager" },
          ],
        });
      }
      if (positionLevel) {
        filters.push({
          title: {
            label: "Position",
            name: "customText20",
          },
          filters: [
            { label: "Business", name: "Business", checked: false },
            { label: "Engineer", name: "Engineer", checked: false },
          ],
        });
      }
      if (currentResidence) {
        filters.push({
          title: {
            label: "Place you live",
            name: "customText40",
          },
          filters: [
            { label: "East Asia", name: "East Asia", checked: false },
            { label: "Southeast Asia", name: "Southeast Asia", checked: false },
            { label: "South Asia", name: "South Asia", checked: false },
            { label: "Europe", name: "Europe", checked: false },
            { label: "North America", name: "North America", checked: false },
            { label: "Oceania", name: "Oceania", checked: false },
            { label: "Japan", name: "Japan", checked: false },
            { label: "Other", name: "Other", checked: false },
          ],
        });
      }

      return filters;
    });

    setFilters([]);
    filterOff();
  };

  useEffect(() => {
    onUpdateFilter && onUpdateFilter(filters);
  }, [filters]);

  return (
    <div className={classNames(styles.searchJobFilter, show && styles.show)}>
      <div className={classNames(styles.header)}>
        <div>Filter</div>
        <div
          className={classNames(styles.clearFilter)}
          onClick={handleClearFilters}
        >
          <span className={classNames(styles.clear)}>Reset</span>
          <img
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cancel.svg`}
            alt="menu_user"
          />
        </div>
        <div className={classNames(styles.clears)} onClick={filterOff}>
          <img
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/cancel.svg`}
            alt="menu_user"
          />
        </div>
      </div>
      {filterDatas.map((filter, index) => (
        <SearchJobFilterItem
          title={filter.title}
          filters={filter.filters}
          hasBorder={filters.length === 1 || index < filters.length - 1}
          key={`item_filter_${index}`}
          onChange={handleChange}
        />
      ))}
      <br />
      <div className={classNames(styles.mobileButton)}>
        <Button onClick={filterOff}>Apply</Button>
        <Button style={{ background: "red" }} onClick={handleClearFilters}>
          Reset
        </Button>
      </div>
    </div>
  );
}

export default SearchJobFilter;
