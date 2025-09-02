// utils/api.js
// Predefined fields as a comma-separated string
const defaultFields =
  "benefits,customText1,customText5,customText6,customText7,customText8,customText9,customText10,customText12,customText13,customText18,customText19,customText20,customText21,customText22,customText23,customText24,customText25,customText40,customTextBlock1,customTextBlock2,customTextBlock3,customTextBlock4,customTextBlock5,dateAdded,dateEnd,description,employmentType,id,isOpen,skills,startDate,title,travelRequirements,salary";

export const searchJobOrders = async (
  query = "",
  fields = defaultFields,
  count = 900,
  start = 0
) => {
  const baseUrl = `https://rest60.bullhornstaffing.com/rest-services/${process.env.NEXT_PUBLIC_BULlHORN_CORPTOKEN}`;
  const endpoint = "/search/JobOrder";
  // Update query to include isOpen:true filter
  const searchQuery = query
    ? `isOpen:true AND title:"${query}"`
    : "isOpen:true";

  const params = new URLSearchParams({
    query: searchQuery,
    fields: fields,
    count: count,
    start: start,
    // sort: "-dateLastPublished",
    sort: "-dateAdded", // sort by recent date added
    BhRestToken: `${process.env.NEXT_PUBLIC_BULlHORN_PATH}`,
  });
  console.log("params", params);
  const url = `${baseUrl}${endpoint}?${params.toString()}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching job orders:", error);
    throw error;
  }
};
