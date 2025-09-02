import { useEffect, useState } from "react";
import * as R from "ramda";

import { getListJobSubmission } from "~/services/getdata";

export default function useListJobSubmission(
  where,
  fields = "",
  count,
  parseJobOrder = false
) {
  const [listJobSubmission, setListJobSubmission] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const getData = async () => {
      if (!where) return;
      setLoading(true);
      try {
        const resOptions = await getListJobSubmission(where, fields, count);
        const data = resOptions.data.listJobSubmission;
        if (parseJobOrder) {
          const mapParse = (it) => {
            it.jobOrder = JSON.parse(it.jobOrder);
            return it;
          };
          R.map(mapParse, data);
        }
        setLoading(false);
        setListJobSubmission(data);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    getData();
  }, [where]);
  return { loading, listJobSubmission };
}
