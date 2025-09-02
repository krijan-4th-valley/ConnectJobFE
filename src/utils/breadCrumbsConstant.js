// To implement breadcrumbs
export const dataEventMap = {
  SELECTION_EVENT: "selection-event",
  CASUAL_EVENT: "casual-event-list",
  TALK_SESSION_EVENT: "talk-session-list",
  "Placement Job": "job-list",
};

export const acceptCategory = {
  "selection-event": "Selection event list",
  "talk-session-list": "Talk-Session event list",
  "casual-event-list": "Casual event list",
  "fair-list": "Fair event list",
  "job-list": "Job list",
};

export const isMidCareerHighClassMap = {
  "[Mid Career]": "mid-career",
  "[BothMidCareer]": "mid-career",
  "[Mid Career, Mid Career High Class]": "mid-career",
  "[Mid Career High Class, Mid Career]": "mid-career",
  "[Mid Career High Class]": "mid-career-high-class",
};

// To implement breadcrumbs
export const acceptMidCareerCategory = {
  "mid-career": "Mid Career",
  "mid-career-high-class": "Mid Career High Class",
};

export const dataFresherMap = {
  "[new grad-abroad x foreigner]": "cj-international",
  "[new grad - japan x foreigner]": "cj-japan",
  "[new grad-abroad x Japanese]": "jp-native",
  "[mid career-business]": "mid-career-business",
  "[mid career-Engineer]": "mid-career-engineer",
};

export const acceptFresher = {
  "cj-international": "Students Worldwide",
  "[new grad-abroad x foreigner]": "Students Worldwide",
  "[new grad - japan x foreigner]": "Foreign students living in Japan",
  "cj-japan": "Foreign students living in Japan",
  "[new grad-abroad x Japanese]": "日本人・海外大生はこちら",
  "jp-native": "日本人・海外大生はこちら",
};

// To implement breadcrumbs
export const acceptMidCategory = {
  "mid-career-business": "Mid Career Business",
  "mid-career-engineer": "Mid Career Engineer",
};

export const isEvent = (ref) => {
  return (
    ref === "selection-event" ||
    ref === "talk-session-list" ||
    ref === "casual-event-list" ||
    ref === "SELECTION_EVENT" ||
    ref === "CASUAL_EVENT" ||
    ref === "TALK_SESSION_EVENT"
  );
};
