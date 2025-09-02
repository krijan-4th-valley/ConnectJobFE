import { useEffect, useState } from "react";
import { getListOptionsMasterDb } from "~/services/getdata";
import transferSelectOptionsMasterDb from "~/utils/transferSelectOptionsMasterDb";

export default function useListOptionsMasterDb(types = "") {
  const [listSelectOptions, setListSelectOptions] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true; // Track if the component is still mounted

    const getData = async () => {
      setLoading(true);
      try {
        const lang = "EN";
        const resOptions = await getListOptionsMasterDb(types, lang);
        const options = resOptions.data.listOptionsMasterDb;
        const valueSelectOptions = transferSelectOptionsMasterDb(options);

        if (isMounted) {
          // Only set state if component is still mounted
          setListSelectOptions(valueSelectOptions);
          setLoading(false);
        }
      } catch (error) {
        console.log("useListOptionsMasterDb ... error...");
        console.error(error);

        if (isMounted) {
          setLoading(false);
        }
      }
    };

    getData();

    return () => {
      isMounted = false; // Cleanup to mark component as unmounted
    };
  }, [JSON.stringify(types)]);

  return {
    loadingState: loading,
    listSelectOptionsMasterDb: listSelectOptions,
  };
}
