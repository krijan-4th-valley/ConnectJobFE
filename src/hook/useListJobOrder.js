import { useEffect, useState } from "react";
import { searchJobOrder } from "~/services/searchJob";

export default function useListJobOrder(
  parentOrderId = undefined,
  filters = [],
  defaultJobs,
  count,
  start,
  fields
) {
  const [jobs, setJobs] = useState(defaultJobs);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);
        const combineFilters = [{ key: "isOpen", value: true }].concat(filters);
      
        const result = await searchJobOrder(
          parentOrderId,
          combineFilters,
          fields,
          count,
          start
        );
        setJobs(result.data.listJobOrder);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    getData();
  }, [JSON.stringify(filters), start, count, fields]);
  return { loading, jobs };
}
