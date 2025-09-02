import { useEffect, useState } from "react";
import { getCandidateData } from "~/services/getdata";

export default function useCandidateData(id, fields = "") {
  const [getCandData, setGetCandData] = useState({});
  const [candLoading, setCandLoading] = useState(true);
  useEffect(() => {
    const getData = async () => {
      setCandLoading(true);
      try {
        const resCand = await getCandidateData(id, fields);
        const data = resCand.data.getCandidate;

        setCandLoading(false);
        setGetCandData(data);
      } catch (error) {
        console.log("getCandidateData ... error...");
        console.error(error);
        setCandLoading(false);
      }
    };

    getData();
  }, [JSON.stringify(fields)]);
  return { candLoading, getCandData };
}
