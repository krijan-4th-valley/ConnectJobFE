import * as R from "ramda";

export default function transferSelectOptionsMasterDb(valueOptions) {
  const initValue = {};

  const objectKeys = R.map((item) => R.prop("type", item), valueOptions);

  const getOptions = (fieldName) => {
    const hasFieldName = R.propEq("type", fieldName);
    const objectItem = R.filter(hasFieldName, valueOptions);
    if (!R.isEmpty(objectItem)) {
      return JSON.parse(R.prop("items", objectItem[0]));
    }
    return [];
  };

  const transferValue = (it) => {
    switch (it) {
      case "COUNTRY":
        initValue.nationality = getOptions(it);
        initValue.nationality_2 = getOptions(it);
        initValue.residence_country = getOptions(it);
        break;
      case "GENDER":
        initValue.gender = getOptions(it);
        break;
      case "PHONE_COUNTRY_CODE":
        initValue.telephone_country_code = getOptions(it);
        break;
      case "DEGREE":
        initValue.degree = getOptions(it);
        break;
      case "EMPLOYMENT_TYPE":
        initValue.current_employment_type = getOptions(it);
        break;
      case "LANGUAGE_LEVEL":
        initValue.english_level = getOptions(it);
        initValue.japan_level = getOptions(it);
        break;
      case "PHNX_JP_EXAM_LIST":
        // including JLPT_LEVEL
        getOptions(it).forEach((element) => {
          if (element["valueEN"] === "JLPT") {
            initValue.jlpt_level = element["children"];
          }
        });
        break;
      case "MAIN_BUSINESS_TYPE":
        initValue.preferred_work_industry = getOptions(it);
        break;
      case "POSITION":
        initValue.experience_0_position = getOptions(it);
        break;
      case "SCHOOL_COUNTRY":
        // including "SCHOOL"
        initValue.school_country = getOptions(it);
        initValue.school = getOptions(it);
        // getOptions(it).forEach((element) => {
        //   element["children"].forEach((smallElement) => {
        //     initValue.school.push(smallElement);
        //   });
        // });
        break;
      case "SCHOOL_MAJOR":
        initValue.major = getOptions(it);
        break;
      // case "PHNX_SKILL_TECH":
      //   initValue.skills = getOptions(it);
      //   break;
      default:
        break;
    }
  };

  R.forEach(transferValue, objectKeys);
  return initValue;
}
