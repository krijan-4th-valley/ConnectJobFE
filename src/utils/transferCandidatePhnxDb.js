import * as R from "ramda";

export default function transferCandidatePhnxDb(
  memberInformation,
  truncate = false
) {
  const initValue = {};

  const objectKeys = R.keys(memberInformation);
  const transferValue = (it) => {
    switch (it) {
      // SaviourDB

      case "firstName":
        initValue.firstName = memberInformation[it];
        break;
      case "middleName":
        initValue.middleName = memberInformation[it];
        break;
      case "lastName":
        initValue.lastName = memberInformation[it];
        break;
      case "nationality":
        initValue.nationality = memberInformation[it];
        break;
      case "nationality_2":
        initValue.nationality2 = memberInformation[it];
        break;
      case "residence_country":
        initValue.residenceCountry = memberInformation[it];
        break;
      case "sns":
        initValue.customText24 = memberInformation[it];
        break;
      case "gender":
        let g = memberInformation[it];
        if (g == "F") {
          g = "Female";
        } else if (g == "M") {
          g = "Male";
        } else if (g == "U") {
          g = "Prefer not to say";
        }
        initValue.gender = g;
        break;
      case "dob_year":
      case "dob_month":
      case "dob_date":
        const { dob_year, dob_month } = memberInformation;
        if (!R.isEmpty(dob_year) && !R.isEmpty(dob_month)) {
          const d_month =
            String(dob_month).length == 1 ? "0" + String(dob_month) : dob_month;
          const d_date = "0" + String(1);
          initValue.birthday = `${dob_year}-${d_month}-${d_date}`;
        }
        break;
      case "email_2nd":
        initValue.email2 = memberInformation[it];
        break;
      case "telephone":
        initValue.phoneNumber = memberInformation[it];
        break;
      case "telephone_country_code":
        initValue.phoneCountryCode = memberInformation[it];
        break;

      case "english_level":
        initValue.lng_enLevelId = memberInformation[it];
        break;
      case "japan_level":
        initValue.lng_jpLevelId = memberInformation[it];
        break;
      case "jlpt_level":
        initValue.lng_jpCertificationId = memberInformation[it];
        break;

      case "experience_0_position":
        initValue.wrk_position = memberInformation[it];
        break;
      case "current_employment_type":
        initValue.wrk_empType = memberInformation[it];
        break;

      case "school":
        initValue.edu_schoolName = memberInformation[it];
        break;
      case "school_other":
        initValue.edu_schoolNameOther = memberInformation[it];
        break;
      case "school_country":
        initValue.edu_schoolCountry = memberInformation[it];
        break;
      case "major":
        initValue.edu_major = memberInformation[it];
        break;
      case "degree":
        initValue.edu_degree = memberInformation[it];
        break;
      case "grad_year":
      case "grad_month":
      case "grad_date":
        const { grad_year, grad_month, grad_date } = memberInformation;
        if (!R.isEmpty(grad_year) && !R.isEmpty(grad_month)) {
          initValue.edu_endedAt = `${grad_year}, ${grad_month}, ${"1"}`;
        }
        break;

      case "preferred_work_industry":
        initValue.dsr_mainBusinessType = memberInformation[it];
        break;

      case "number_companies_experience":
        initValue.customInt11 = memberInformation[it];
        break;

      default:
        break;
    }
  };

  R.forEach(transferValue, objectKeys);

  if (truncate === true) {
    return R.reject(R.anyPass([R.isEmpty, R.isNil]))(initValue);
  }
  return initValue;
}
