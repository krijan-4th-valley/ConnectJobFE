import * as R from "ramda";

export default function transferSelectOptions(valueOptions) {
  const initValue = {};

  const objectKeys = R.map((item) => R.prop("field", item), valueOptions);

  const getOptions = (fieldName) => {
    const hasFieldName = R.propEq("field", fieldName);
    const objectItem = R.filter(hasFieldName, valueOptions);
    if (!R.isEmpty(objectItem)) {
      return R.prop("options", objectItem[0]);
    }
    return [];
  };

  const transferOptions = (it) => {
    switch (it) {
      case "customText9":
        initValue.nationality = getOptions(it);
        break;
      case "customText6":
        initValue.english_level = getOptions(it);
        break;
      case "customText8":
        initValue.japan_level = getOptions(it);
        break;
      case "customText10":
        initValue.jlpt_level = getOptions(it);
        break;
      case "occupation":
        initValue.experience_0_position = getOptions(it);
        break;
      case "employeeType":
        initValue.current_employment_type = getOptions(it);
        break;
      case "customText1":
        initValue.school_country = getOptions(it);
        break;
      case "type":
        initValue.actively_looking = getOptions(it);
        break;
      // case "willRelocate":
      //   initValue.relocate_to_japan = getOptions(it);
      //   break;
      case "customText31":
        initValue.nationality_2 = getOptions(it);
        break;
      case "customText40":
        initValue.residence_country = getOptions(it);
        break;
      case "customInt10":
        initValue.work_exp = getOptions(it);
        break;
      case "customTextBlock9":
        initValue.telephone_country_code = getOptions(it);
        break;
      case "customText7":
        initValue.major = getOptions(it);
        break;
      case "degreeList":
        initValue.degree = getOptions(it);
        break;
      // case "customTextBlock2":
      //   initValue.skills = getOptions(it);
      //   break;
      case "customText17":
        initValue.preferred_work_industry = getOptions(it);
        break;
      case "employmentPreference":
        initValue.current_annual_income = getOptions(it);
        break;
      case "customText20":
        initValue.school = getOptions(it);
        break;
      case "customText21":
        initValue.minimum_desired_income = getOptions(it);
        break;
      case "customTextBlock10":
        initValue.latest_occupation = getOptions(it);
        break;
      default:
        break;
    }
  };

  R.forEach(transferOptions, objectKeys);

  return initValue;
}
