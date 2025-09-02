// hooks/useDebouncedSearch.js
import { useState, useEffect } from "react";
import { debounce } from "lodash";

const useDebouncedSearch = (query, delay = 500) => {
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    const handler = debounce(() => {
      setDebouncedQuery(query);
    }, delay);

    handler();
    return () => handler.cancel(); // Cleanup the debounce on unmount
  }, [query, delay]);

  return debouncedQuery;
};

export default useDebouncedSearch;