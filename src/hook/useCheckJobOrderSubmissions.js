import { useEffect, useState } from "react";
// import * as R from "ramda";

import { getListJobSubmission } from "~/services/getdata";

const eventList = ["CASUAL_EVENT", "TALK_SESSION_EVENT", "SELECTION_EVENT"];

export default function useCheckJobOrderSubmissions(job, candidateId) {
  const [jobOrderSubmissions, setJobOrderSubmissions] = useState();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let jobOrderIds = [];
    if (job && eventList.includes(job.customText6)) {
      jobOrderIds = JSON.parse(job.customTextBlock4);
    } else {
      jobOrderIds = [job.id];
    }
    const createJobOrderCondition = () => {
      if (!jobOrderIds || jobOrderIds.length === 0) return undefined;
      if (jobOrderIds.length === 1) {
        return `jobOrder.id = ${jobOrderIds[0]}`;
      } else {
        let where = "";
        for (let index = 0; index < jobOrderIds.length; index++) {
          const id = jobOrderIds[index];
          where = `${where} OR jobOrder.id = ${id}`;
        }
      }
    };
    const createCondition = () => {
      const jobOrderCondition = createJobOrderCondition();
      return jobOrderCondition
        ? `candidate = ${candidateId} AND ${jobOrderCondition}`
        : `candidate = ${candidateId}`;
    };
    const getData = async () => {
      setLoading(true);
      try {
        const resOptions = await getListJobSubmission(
          createCondition(),
          "id",
          100
        );
        const data = resOptions.data.listJobSubmission;
        const itemIds = data.map((item) => parseInt(item.id));
        const newJobOrderSubmissions = {};
        jobOrderIds.forEach((id) => {
          newJobOrderSubmissions[id] = itemIds.includes(id);
        });
        setLoading(false);
        setJobOrderSubmissions(newJobOrderSubmissions);
      } catch (error) {
        console.log("useCheckJobOrderSubmissions ... error...", error);
        console.error(error);
        setLoading(false);
      }
    };

    if (job && candidateId) getData();
  }, [JSON.stringify(job), candidateId]);
  return { loading, jobOrderSubmissions };
}
