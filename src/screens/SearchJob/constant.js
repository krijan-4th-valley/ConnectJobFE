export const acceptCategory = {
  "mid-career-business": "mid career-business",
  "mid-career-engineer": "mid career-Engineer",
  myanmar: "Myanmar",

  //"selection-event": "Selection event list",
  "selection-event&jp-native": "Selection event list",
  "selection-event&cj-international": "Selection event list",
  "selection-event&cj-japan": "Selection event list",

  //"talk-session-list": "Talk session list",
  "talk-session-list&jp-native": "Talk session list",
  "talk-session-list&cj-japan": "Talk session list",

  //"casual-event-list": "Casual event list",
  "casual-event-list&jp-native": "Casual event list",
  "casual-event-list&cj-international": "Casual event list",
  "casual-event-list&cj-japan": "Casual event list",

  //"fair-list": "Fair list",
  "fair-list&jp-native": "Fair event list",
  "fair-list&cj-international": "Fair event list",
  "fair-list&cj-japan": "Fair event list",

  //"job-list": "Job list",
  "job-list&jp-native": "Job list",
  "job-list&cj-international": "Job list",
  "job-list&cj-japan": "Job list",
};

export const acceptCategoryBreadcrumb = {
  "mid-career&mid-career-business": "Mid Career Business",
  "mid-career&mid-career-engineer": "Mid Career Engineer",
  "mid-career-high-class&mid-career-business": "Mid Career Business",
  "mid-career-high-class&mid-career-engineer": "Mid Career Engineer",
  myanmar: "Jobs & Events Jobs",
};

export const filterKey = [
  "customText22",
  "customText21",
  "customText23",
  "customText20",
  "customText40",
  "customText24",
];

export function isShowEventLocation(category) {
  if (!category || typeof category !== "string") {
    return false; // Return false if category is null, undefined, or not a string
  }

  return (
    category.endsWith("jp-native") ||
    category.endsWith("cj-international") ||
    category === "mid-career-business" ||
    category === "mid-career-engineer" 
    // category === "title"
  );
}

export function getEventFilter(eventType) {
  switch (eventType) {
    case "selection-event&jp-native":
      return [
        { key: "employmentType", value: "EVENT" },
        { key: "customText6", value: "SELECTION_EVENT" },
        { key: "customText24", value: "new grad-abroad x Japanese" },
      ];
    case "selection-event&cj-international":
      return [
        { key: "employmentType", value: "EVENT" },
        { key: "customText6", value: "SELECTION_EVENT" },
        { key: "customText24", value: "new grad-abroad x foreigner" },
      ];
    case "selection-event&cj-japan":
      return [
        { key: "employmentType", value: "EVENT" },
        { key: "customText6", value: "SELECTION_EVENT" },
        { key: "customText24", value: "new grad - japan x foreigner" },
      ];

    // talk-session - no cj-international
    case "talk-session-list&jp-native":
      return [
        { key: "employmentType", value: "EVENT" },
        { key: "customText6", value: "TALK_SESSION_EVENT" },
        { key: "customText24", value: "new grad-abroad x Japanese" },
      ];

    case "talk-session-list&cj-international":
      return [
        { key: "employmentType", value: "EVENT" },
        { key: "customText6", value: "TALK_SESSION_EVENT" },
        { key: "customText24", value: "new grad-abroad x foreigner" },
      ];

    // casual-event
    case "casual-event-list&jp-native":
      return [
        { key: "employmentType", value: "EVENT" },
        { key: "customText6", value: "CASUAL_EVENT" },
        { key: "customText24", value: "new grad-abroad x Japanese" },
      ];
    case "casual-event-list&cj-international":
      return [
        { key: "employmentType", value: "EVENT" },
        { key: "customText6", value: "CASUAL_EVENT" },
        { key: "customText24", value: "new grad-abroad x foreigner" },
      ];
    case "casual-event-list&cj-japan":
      return [
        { key: "employmentType", value: "EVENT" },
        { key: "customText6", value: "CASUAL_EVENT" },
        { key: "customText24", value: "new grad - japan x foreigner" },
      ];

    // fair-event
    case "fair-list&jp-native":
      return [
        { key: "employmentType", value: "EVENT" },
        { key: "customText6", value: "FAIR_EVENT" },
        { key: "customText24", value: "new grad-abroad x Japanese" },
      ];
    case "fair-list&cj-international":
      return [
        { key: "employmentType", value: "EVENT" },
        { key: "customText6", value: "FAIR_EVENT" },
        { key: "customText24", value: "new grad-abroad x foreigner" },
      ];
    case "fair-list&cj-japan":
      return [
        { key: "employmentType", value: "EVENT" },
        { key: "customText6", value: "FAIR_EVENT" },
        { key: "customText24", value: "new grad - japan x foreigner" },
      ];

    // job-list
    case "job-list&jp-native":
      return [
        { key: "employmentType", value: "CJP JOB" },
        { key: "customText6", value: "Placement Job" },
        { key: "customText24", value: "new grad-abroad x Japanese" },
      ];
    case "job-list&cj-international":
      return [
        { key: "employmentType", value: "CJP JOB" },
        { key: "customText6", value: "Placement Job" },
        { key: "customText24", value: "new grad-abroad x foreigner" },
      ];
    case "job-list&cj-japan":
      return [
        { key: "employmentType", value: "CJP JOB" },
        { key: "customText6", value: "Placement Job" },
        { key: "customText24", value: "new grad - japan x foreigner" },
      ];
    // job search by title
    case "title":
      return [
        {
          key: "",
          value: "",
        },
      ];
    case "mid-career&mid-career-business":
      return [
        {
          key: "customText24",
          value: "mid career-business",
        },
        { key: "customText23", value: "Mid Career", logicalOR: "true" },
        { key: "customText5", value: "1" },
      ];
    case "mid-career&mid-career-engineer":
      return [
        {
          key: "customText24",
          value: "mid career-Engineer",
        },
        { key: "customText23", value: "Mid Career", logicalOR: "true" },
        { key: "customText5", value: "1" },
      ];
    case "mid-career-high-class&mid-career-business":
      return [
        {
          key: "customText24",
          value: "mid career-business",
        },
        {
          key: "customText23",
          value: "Mid Career High Class",
          logicalOR: "true",
        },
        { key: "customText5", value: "1" },
      ];
    case "mid-career-high-class&mid-career-engineer":
      return [
        {
          key: "customText24",
          value: "mid career-Engineer",
        },
        {
          key: "customText23",
          value: "Mid Career High Class",
          logicalOR: "true",
        },
        { key: "customText5", value: "1" },
      ];
    case "myanmar":
      return [{ key: "customText24", value: "Myanmar" }];
  }
  return [];
}

export function isPositionCategory(category) {
  console.log("Category received:", category); // Debugging log

  if (!category || typeof category !== "string") {
    console.log("Invalid category:", category); // Debugging log
    return false;
  }

  return (
    category.endsWith("jp-native") ||
    category.endsWith("cj-international") ||
    category.endsWith("cj-japan") ||
    category === "myanmar" ||
    category === "title"
  );
}

export function isJobLevel(category) {
  return category === "myanmar" || category === "title";
}
