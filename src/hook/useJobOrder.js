import { useEffect, useState } from "react";
import { getListEntityFiles } from "~/services/getdata";
import { getJobOrder } from "~/services/searchJob";
import useListEntityFile from "./useListEntityFile";

// filteType only Logo: fileType="[image]company logo"
export default function useJobOrder({ id, fields, fileType = "*" }) {
  // export default function useJobOrder(jobOrderId) {
  const [job, setJob] = useState(undefined);
  const [loading, setLoading] = useState(true);
  const { loadingImages, files } = useListEntityFile({
    entityId: id,
    entityType: "JobOrder",
    fileType,
  });

  useEffect(() => {
    const getData = async () => {
      const result = await getJobOrder({ id, fields });
      setJob(result.data.getJobOrder);
      setLoading(false);
    };

    getData();
  }, [id]);

  useEffect(() => {
    if (files && job) {
      setJob({ ...job, files });
    }
  }, [JSON.stringify(files), JSON.stringify(job)]);

  return { loading, loadingImages, job };
}
