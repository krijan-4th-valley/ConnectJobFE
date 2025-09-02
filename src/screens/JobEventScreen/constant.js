export const getTitleAndDescription = (type) => {
  const titles = {
    students_worldwide: "Students Worldwide",
    international_student_studying_in_japan: "International Students in Japan",
    japanese_speakers: "日本人・海外大生はこちら",
    "mid-career": "Mid-Career",
    "mid-career-high-class": "Mid-Career High Class",
  };

  const descriptions = {
    students_worldwide: "Description for Students Worldwide",
    international_student_studying_in_japan:
      "Description for International Students in Japan",
    japanese_speakers: "Description for Japanese Speakers",
    "mid-career": "Description for Mid-Career",
    "mid-career-high-class": "Description for Mid-Career High Class",
  };

  return {
    title: titles[type],
    description: descriptions[type],
  };
};
