import { useContext, useEffect, useState } from "react";
import { searchJobOrder } from "~/services/searchJob";
import XDate from "xdate";
import UserContext from "~/context/UserContext";
import { getListJobSubmission } from "~/services/getdata";

const eventList = ["CASUAL_EVENT", "TALK_SESSION_EVENT", "SELECTION_EVENT"];

export default function useDateMemo(job) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(undefined);
  const [dateMemos, setDateMemos] = useState([]);

  const { attributes } = useContext(UserContext);

  useEffect(() => {
    const getDate = (startDate, endDate) => {
      startDate = new XDate(parseInt(startDate));
      endDate = new XDate(parseInt(endDate));
      startDate = startDate.toString("yyyy-MM-dd");
      endDate = endDate.toString("yyyy-MM-dd");
      return `${endDate}`;
    };
    const isSelectionEvent = job.customText6 === "SELECTION_EVENT";
    let jobOrderIds = [];
    if (job && eventList.includes(job.customText6)) {
      try {
        jobOrderIds = JSON.parse(job.customTextBlock4);
      } catch (error) {
        console.error("Error parsing JSON:", error);
        // jobOrderIds = [parseInt(job.id)]; // Default value or empty array
      }
      // jobOrderIds = JSON.parse(job.customTextBlock4);
    } else {
      jobOrderIds = [parseInt(job.id)];
    }

    const createJobOrderCondition = () => {
      if (!jobOrderIds || jobOrderIds.length === 0) return undefined;
      if (jobOrderIds.length === 1) {
        return `jobOrder.id = ${jobOrderIds[0]}`;
      } else {
        let where = "";
        for (let index = 0; index < jobOrderIds.length; index++) {
          const id = jobOrderIds[index];
          if (index > 0) {
            where = `${where} OR jobOrder.id = ${id}`;
          } else {
            where = `jobOrder.id = ${id}`;
          }
        }
        return where;
      }
    };
    const createJobSumissionCondition = () => {
      const candidateId = attributes?.id;
      const jobOrderCondition = createJobOrderCondition();
      // console.log("createJobSumissionCondition... ", {
      //   candidateId,
      //   jobOrderCondition,
      // });
      return jobOrderCondition
        ? `candidate= ${candidateId} AND (${jobOrderCondition})`
        : `candidate = ${candidateId}`;
    };

    const getJobOrderItemIds = async () => {
      if (!attributes?.id) return undefined;
      const where = createJobSumissionCondition();

      try {
        const resOptions = await getListJobSubmission(
          where,
          "id,candidate,jobOrder",
          100
        );
        const data = resOptions.data.listJobSubmission;
        const itemIds = data.map((item) => {
          const jobOrder = JSON.parse(item.jobOrder);
          return jobOrder.id;
        });
        const jobOrderSubmissions = {};
        jobOrderIds.forEach((id) => {
          jobOrderSubmissions[id] = itemIds.includes(id);
        });
        // console.log("getJobOrderItemIds... ", {
        //   job,
        //   where,
        //   jobOrderIds,
        //   jobOrderSubmissions,
        //   itemIds,
        //   jobOrderIds,
        //   data,
        // });
        return jobOrderSubmissions;
      } catch (error) {
        console.error(error);
      }
    };

    const getJobs = async (childIds, jobOrderIdSubmission) => {
      try {
        setLoading(true);
        let parentOrderId = undefined;
        let value = childIds.length === 1 ? childIds[0] : childIds;
        let filters = [{ key: "id", value }];
        let fields = [
          "id",
          "startDate",
          "dateEnd",
          "customTextBlock2",
        ].toString();
        let count = 10;
        let start = 0;

        const result = await searchJobOrder(
          parentOrderId,
          filters,
          fields,
          count,
          start
        );
        let atLeastOneApplied = false;
        let memoDatas = result?.data?.listJobOrder.map((item) => {
          // console.log("memoDatas.. ", { item, jobOrderIdSubmission });
          const id = typeof item.id === "string" ? parseInt(item.id) : item.id;
          const isApply = jobOrderIdSubmission
            ? jobOrderIdSubmission[id]
              ? true
              : false
            : false;
          atLeastOneApplied = atLeastOneApplied || isApply;

          let isDisabled = isApply;

          if (isSelectionEvent && atLeastOneApplied) isDisabled = true;

          return {
            id: item.id,
            date: getDate(item.startDate, item.dateEnd),
            memo: item.customTextBlock2,
            disable: isDisabled,
            isApply: isApply,
          };
        });
        setDateMemos(memoDatas);
        setLoading(false);
      } catch (err) {
        setLoading(false);
        setError(err);
        console.error(err);
      }
    };

    async function execution() {
      const jobOrderIdSubmission = await getJobOrderItemIds();
      if (job && eventList.includes(job.customText6)) {
        let childIds = [];
        try {
          childIds = JSON.parse(job.customTextBlock4);
        } catch (error) {
          console.error("Error parsing JSON:", error);
          // Optionally provide a default value
          childIds = []; // Default to an empty array or appropriate fallback
        }
        if (childIds && childIds.length > 0) {
          await getJobs(childIds, jobOrderIdSubmission);
        }
      } else {
        const id = typeof job.id === "string" ? parseInt(job.id) : job.id;
        const isApply = jobOrderIdSubmission
          ? jobOrderIdSubmission[id]
            ? true
            : false
          : false;
        setDateMemos([
          {
            id: job.id,
            date: getDate(job.startDate, job.dateEnd),
            memo: job.customTextBlock2,
            disable: isApply,
            isApply: isApply,
          },
        ]);
      }
    }
    execution();
  }, [JSON.stringify(job), attributes?.id]);

  return { loading, error, dateMemos };
}
