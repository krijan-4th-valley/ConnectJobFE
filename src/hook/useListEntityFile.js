import { useEffect, useState } from "react";
import { getListEntityFiles } from "~/services/getdata";

export default function useListEntityFile({
  entityId,
  entityType,
  fileType = "*",
}) {
  const [loadingImages, setLoadingImages] = useState(false);
  const [files, setFiles] = useState(undefined);
  useEffect(() => {
    const getData = async () => {
      const files = await getListEntityFiles({
        entityId,
        entityType,
        fileType,
      });
      setFiles(files);
      setLoadingImages(true);
    };

    getData();
  }, [entityId]);

  return { loadingImages, files, entityId };
}
