import React, { useState, useEffect } from "react";
import useListEntityFile from "~/hook/useListEntityFile";
import SearchJobItemPc from "./SearchJobItemPc";
import SearchJobItemSp from "./SearchJobItemSp";

const SearchJobItem = (props) => {
  // return <SearchJobItemPc {...props} />;
  const { item, view } = props;
  const { id } = item;
  const { files } = useListEntityFile({
    entityId: id,
    entityType: "JobOrder",
    fileType: "[image]company logo",
  });
  const [tags, setTags] = useState([]);

  useEffect(() => {
    const listTag = [];
    const parseToArray = (val) => {
      if (!val) return [];
      if (Array.isArray(val)) return val;
      if (typeof val === "string") {
        try {
          const parsed = JSON.parse(val);
          if (Array.isArray(parsed)) return parsed;
          return [parsed];
        } catch {
          return [val];
        }
      }
      return [val];
    };

    if (item.customText23) {
      listTag.push(parseToArray(item.customText23).join(", "));
    }
    if (item.customText20) {
      listTag.push(parseToArray(item.customText20).join(", "));
    }
    if (item.customText22) {
      listTag.push(parseToArray(item.customText22).join(", "));
    }
    if (item.customText40) {
      listTag.push(parseToArray(item.customText40).join(", "));
    }
    setTags(listTag);
  }, [item]);

  return (
    <>
      {view === "list" && (
        <SearchJobItemPc {...props} files={files} tags={tags} />
      )}
      {view === "grid" && (
        <SearchJobItemSp {...props} files={files} tags={tags} />
      )}
    </>
  );
};

export default SearchJobItem;
