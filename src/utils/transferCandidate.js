import * as R from "ramda";

export default function transferCandidate(memberInformation, truncate = false) {
  const initValue = {};

  const objectKeys = R.keys(memberInformation);
  const transferValue = (it) => {
    switch (it) {
      case "firstName":
        initValue.firstName = memberInformation[it];
        break;
      case "middleName":
        initValue.middleName = memberInformation[it];
        break;
      case "lastName":
        initValue.lastName = memberInformation[it];
        break;
      case "name":
        initValue.name = memberInformation[it];
        break;
      case "nationality":
        initValue.customText9 = memberInformation[it];
        break;
      case "nationality_2":
        initValue.customText31 = memberInformation[it];
        break;
      case "residence_country":
        initValue.customText40 = memberInformation[it];
        break;
      case "sns":
        initValue.customText24 = memberInformation[it];
        break;
      case "gender":
        initValue.gender = memberInformation[it];
        break;
      case "dob_year":
      case "dob_month":
      case "dob_date":
        const { dob_year, dob_month } = memberInformation;
        if (!R.isEmpty(dob_year) && !R.isEmpty(dob_month)) {
          initValue.dateOfBirth = new Date(
            dob_year,
            dob_month - 1,
            2
          ).getTime();
        }
        break;
      case "email":
        initValue.email = memberInformation[it];
        break;
      case "email_2nd":
        initValue.email2 = memberInformation[it];
        break;
      case "telephone":
        initValue.mobile = memberInformation[it];
        break;
      case "english_level":
        initValue.customText6 = memberInformation[it];
        break;
      case "japan_level":
        initValue.customText8 = memberInformation[it];
        break;
      case "jlpt_level":
        initValue.customText10 = memberInformation[it];
        break;
      case "school":
        initValue.customText20 = memberInformation[it];
        break;
      case "school_other":
        initValue.customText25 = memberInformation[it];
        break;
      case "school_country":
        initValue.customText1 = memberInformation[it];
        break;
      case "major":
        initValue.customText7 = memberInformation[it];
        break;
      case "degree":
        initValue.degreeList = memberInformation[it];
        break;
      case "grad_year":
      case "grad_month":
      case "grad_date":
        const { grad_year, grad_month } = memberInformation;
        if (!R.isEmpty(grad_year) && !R.isEmpty(grad_month)) {
          initValue.customDate1 = new Date(
            grad_year,
            grad_month - 1,
            2
          ).getTime();
        }
        break;

      case "telephone_country_code":
        initValue.customTextBlock9 = memberInformation[it];
        break;
      case "id":
        initValue.id = memberInformation[it];
        break;
      // ---------------------------------------MID CAREER FIELDS--------------------------------------------------------
      case "work_exp":
        initValue.customInt10 = memberInformation[it];
        break;
      case "experience_0_position":
        initValue.occupation = memberInformation[it];
        break;
      case "experience_1_position":
        initValue.customText4 = memberInformation[it] ?? "";
        break;
      case "experience_2_position":
        initValue.customText26 = memberInformation[it] ?? "";
        break;
      case "preferred_work_industry":
        initValue.customText17 = memberInformation[it];
        break;
      case "number_companies_experience":
        initValue.customInt11 = memberInformation[it] ?? "";
        break;
      case "experience_0_company_name":
        initValue.companyName = memberInformation[it] ?? "";
        break;
      case "experience_1_company_name":
        initValue.customText19 = memberInformation[it] ?? "M";
        break;
      case "experience_2_company_name":
        initValue.customText22 = memberInformation[it] ?? "M";
        break;
      case "experience_0_industry":
        initValue.customText32 = memberInformation[it] ?? "";
        break;
      case "experience_1_industry":
        initValue.customText36 = memberInformation[it] ?? "";
        break;
      case "experience_2_industry":
        initValue.customText15 = memberInformation[it] ?? "";
        break;
      case "experience_0_year":
        initValue.customInt4 = memberInformation[it] ?? "";
        break;
      case "experience_1_year":
        initValue.customInt5 = memberInformation[it] ?? "";
        break;
      case "experience_2_year":
        initValue.customInt6 = memberInformation[it] ?? "";
        break;
      case "experience_0_occupation_formatted":
        initValue.customTextBlock6 = memberInformation[it] ?? "";
        break;
      case "experience_1_occupation_formatted":
        initValue.customTextBlock2 = memberInformation[it] ?? "";
        break;
      case "experience_2_occupation_formatted":
        initValue.customTextBlock5 = memberInformation[it] ?? "";
        break;
      case "second_criterion_jobs_changing":
        initValue.customText28 = memberInformation[it] ?? "";
        break;
      case "reason_changing_jobs":
        initValue.customText27 = memberInformation[it] ?? "";
        break;
      case "third_criterion_jobs_changing":
        initValue.customText3 = memberInformation[it] ?? "";
        break;
      case "desired_occupation":
        initValue.customTextBlock4 = memberInformation[it] ?? "";
        break;
      case "job_search_status":
        initValue.type = memberInformation[it] ?? "";
        break;
      case "most_important_criterion_changing_jobs":
        initValue.customText11 = memberInformation[it] ?? "";
        break;
      case "desirability_finding_job_japan":
        initValue.customText37 = memberInformation[it] ?? "";
        break;
      case "desired_work_style":
        initValue.customText23 = memberInformation[it] ?? "";
        break;
      case "prefecture_reside":
        initValue.customTextBlock1 = memberInformation[it];
        break;
      case "desired_work_location":
        initValue.customText33 = memberInformation[it];
        break;
      case "github_link":
        initValue.customText16 = memberInformation[it];
        break;
      case "available_framework":
        initValue.customTextBlock10 = memberInformation[it];
        break;
      case "availabe_programming_language":
        initValue.customTextBlock7 = memberInformation[it];
        break;
      case "linkedin_url":
        initValue.customText12 = memberInformation[it];
        break;
      case "current_annual_income":
        initValue.employmentPreference = memberInformation[it];
        break;
      case "minimum_desired_income":
        initValue.customText21 = memberInformation[it];
        break;
      case "mid_career_candidate":
        initValue.customInt3 = memberInformation[it];
        break;
      case "earliest_start_year":
      case "earliest_start_month":
      case "earliest_start_date":
        const {
          earliest_start_year,
          earliest_start_month,
          earliest_start_date,
        } = memberInformation;
        if (
          !R.isEmpty(earliest_start_year) &&
          !R.isEmpty(earliest_start_month) &&
          !R.isEmpty(earliest_start_date)
        ) {
          initValue.dateAvailable = new Date(
            earliest_start_year,
            earliest_start_month - 1,
            earliest_start_date
          ).getTime();
        }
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
