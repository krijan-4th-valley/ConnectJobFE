import * as R from "ramda";

const parseArray = (value) => {
  console.log("type of value", typeof value);
  if (typeof value === "string") {
    // Remove the big brackets from the string
    value = value.replace(/[\[\]]/g, '');
    return value
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item)
      .map((item) => {
        const match = item.match(/value=([^}]+)/);
        return match ? match[1] : item;
      });
  } else if (
    Array.isArray(value) &&
    typeof value[0] === "object" &&
    value[0] !== null
  ) {
    return value.map((item) => item.value);
  } else {
    console.warn("Unsupported input format");
    return [];
  }
};

export default function transferFieldForm(valueCandidate) {
  const initValue = {};
  const objectKeys = R.keys(valueCandidate);

  const transferValue = (it) => {
    switch (it) {
      case "firstName":
        initValue.firstName = valueCandidate[it] ?? "";
        break;
      case "middleName":
        initValue.middleName = valueCandidate[it] ?? "";
        break;
      case "lastName":
        initValue.lastName = valueCandidate[it] ?? "";
        break;
      case "customText9":
        initValue.nationality = valueCandidate[it] ?? "";
        break;
      case "customText31":
        initValue.nationality_2 = valueCandidate[it] ?? "";
        break;
      case "customText40":
        initValue.residence_country = valueCandidate[it] ?? "";
        break;
      case "gender":
        initValue.gender = valueCandidate[it] ?? "M";
        break;
      case "dateOfBirth":
        const { dateOfBirth } = valueCandidate;
        if (!R.isNil(dateOfBirth) && !R.isEmpty(dateOfBirth)) {
          const dob = new Date(parseInt(dateOfBirth, 10));
          initValue.dob_year = dob.getFullYear();
          initValue.dob_month = dob.getMonth() + 1;
          initValue.dob_date = 1;
        } else {
          initValue.dob_year = 1990;
          initValue.dob_month = 1;
          initValue.dob_date = 1;
        }
        break;
      case "email":
        initValue.email = valueCandidate[it] ?? "";
        break;
      case "email2":
        initValue.email_2nd = valueCandidate[it] ?? "";
        break;
      case "mobile":
        initValue.telephone = valueCandidate[it] ?? "";
        break;
      case "customText23":
        initValue.desired_work_style = valueCandidate[it] ?? "";
        break;
      case "customText6":
        initValue.english_level = valueCandidate[it] ?? "";
        break;
      case "customText8":
        initValue.japan_level = valueCandidate[it] ?? "";
        break;
      case "customText24":
        initValue.sns = valueCandidate[it] ?? "";
        break;
      case "customText10":
        initValue.jlpt_level = valueCandidate[it] ?? "";
        break;
      case "occupation":
        initValue.experience_0_position = valueCandidate[it] ?? "";
        break;
      case "customText4":
        initValue.experience_1_position = valueCandidate[it] ?? "";
        break;
      case "customText26":
        initValue.experience_2_position = valueCandidate[it] ?? "";
        break;
      case "companyName":
        initValue.experience_0_company_name = valueCandidate[it] ?? "";
        break;
      case "customText19":
        initValue.experience_1_company_name = valueCandidate[it] ?? "";
        break;
      case "customText22":
        initValue.experience_2_company_name = valueCandidate[it] ?? "";
        break;
      case "employeeType":
        initValue.current_employment_type = valueCandidate[it] ?? "";
        break;
      case "customText28":
        initValue.second_criterion_jobs_changing = R.head(
          valueCandidate[it]?.replace(/[\[\]"]/g, "").split(",") ?? []
        );
        break;
      case "customText20":
        initValue.school = valueCandidate[it] ?? "";
        break;
      case "customText25":
        initValue.school_other = valueCandidate[it] ?? "";
        break;
      case "customText1":
        initValue.school_country = valueCandidate[it] ?? "";
        break;
      case "customText7":
        let major = valueCandidate[it] ?? "";
        major = major.replace("[", "");
        major = major.replace("]", "");
        initValue.major = R.head(major.split(","));
        break;
      case "degreeList":
        let degree = valueCandidate[it] ?? "";
        degree = degree.replace("[", "");
        degree = degree.replace("]", "");
        const isUpperCase = (c) => {
          return /^[A-Z]+$/g.test(c);
        };
        if (isUpperCase(degree)) {
          degree = degree.toLowerCase();
          degree = degree.charAt(0).toUpperCase() + degree.slice(1);
        }
        initValue.degree = R.head(degree.split(","));
        break;
      case "customDate1":
        const { customDate1 } = valueCandidate;
        if (!R.isNil(customDate1) && !R.isEmpty(customDate1)) {
          const grad = new Date(parseInt(customDate1, 10));
          initValue.grad_year = grad.getFullYear();
          initValue.grad_month = grad.getMonth() + 1;
          initValue.grad_date = 1;
        } else {
          initValue.grad_year = 2010;
          initValue.grad_month = 1;
          initValue.grad_date = 1;
        }
        break;
      case "dateAvailable":
        const { dateAvailable } = valueCandidate;
        if (!R.isNil(dateAvailable) && !R.isEmpty(dateAvailable)) {
          const grad = new Date(parseInt(dateAvailable, 10));
          initValue.earliest_start_year = grad.getFullYear();
          initValue.earliest_start_month = grad.getMonth() + 1;
          initValue.earliest_start_date = grad.getDate();
        }
        break;
      case "type":
        initValue.job_search_status = valueCandidate[it] ?? "";
        break;
      case "customText21":
        initValue.minimum_desired_income = valueCandidate[it] ?? "";
        break;
      case "customText17":
        let preferred_work_industry = valueCandidate[it] ?? "";
        preferred_work_industry = preferred_work_industry.replace("[", "");
        preferred_work_industry = preferred_work_industry.replace("]", "");
        initValue.preferred_work_industry = R.head(
          preferred_work_industry.split(",")
        );
        break;
      case "customInt10":
        initValue.work_exp = valueCandidate[it] ?? "";
        break;
      case "customInt11":
        initValue.number_companies_experience = valueCandidate[it] ?? "";
        break;
      case "customInt3":
        initValue.mid_career_candidate = valueCandidate[it] ?? "";
        break;
      case "customTextBlock9":
        initValue.telephone_country_code = valueCandidate[it] ?? "";
        break;
      case "id":
        initValue.id = valueCandidate[it] ?? "";
        break;
      case "customTextBlock6":
        const [category, subCategory] = (valueCandidate[it] ?? "")
          .split(", Sub-Category: ")
          .map((item) => item.replace("Category: ", "").trim());
        initValue.experience_0_occupation = category || "";
        initValue.experience_0_occupation_sub_category = subCategory || "";
        break;
      case "customTextBlock2":
        const [category2, subCategory2] = (valueCandidate[it] ?? "")
          .split(", Sub-Category: ")
          .map((item) => item.replace("Category: ", "").trim());
        initValue.experience_1_occupation = category2 || "";
        initValue.experience_1_occupation_sub_category = subCategory2 || "";
        break;
      case "customTextBlock5":
        const [category4, subCategory4] = (valueCandidate[it] ?? "")
          .split(", Sub-Category: ")
          .map((item) => item.replace("Category: ", "").trim());
        initValue.experience_2_occupation = category4 || "";
        initValue.experience_2_occupation_sub_category = subCategory4 || "";
        break;
      case "customText32":
        initValue.experience_0_industry = valueCandidate[it] ?? "";
        break;
      case "customText36":
        initValue.experience_1_industry = valueCandidate[it] ?? "";
        break;
      case "customText15":
        initValue.experience_2_industry = valueCandidate[it] ?? "";
        break;
      case "customInt4":
        initValue.experience_0_year = valueCandidate[it] ?? "";
        break;
      case "customInt5":
        initValue.experience_1_year = valueCandidate[it] ?? "";
        break;
      case "customInt6":
        initValue.experience_2_year = valueCandidate[it] ?? "";
        break;
      case "customText27":
        initValue.reason_changing_jobs = R.head(
          valueCandidate[it]?.replace(/[\[\]"]/g, "").split(",") ?? []
        );
        break;
      case "customText3":
        initValue.third_criterion_jobs_changing = R.head(
          valueCandidate[it]?.replace(/[\[\]"]/g, "").split(",") ?? []
        );
        break;
      case "customTextBlock4":
        const [category3, subCategory3] = (valueCandidate[it] ?? "")
          .split(", Sub-Category: ")
          .map((item) => item.replace("Category: ", "").trim());
        initValue.desired_occupation = category3 || "";
        initValue.desired_occupation_sub_category = subCategory3 || "";
        break;
      case "customText11":
        initValue.most_important_criterion_changing_jobs = R.head(
          valueCandidate[it]?.replace(/[\[\]"]/g, "").split(",") ?? []
        );
        break;
      case "customText37":
        initValue.desirability_finding_job_japan = valueCandidate[it] ?? "";
        break;
      case "customTextBlock1": // Prefecture of residence
        initValue.prefecture_reside = parseArray(valueCandidate[it]);
        break;
      case "customText33":
        initValue.desired_work_location = valueCandidate[it] ?? "";
        break;
      case "customText16":
        initValue.github_link = valueCandidate[it] ?? "";
        break;
      case "customTextBlock10": // Available frameworks
        initValue.available_framework = parseArray(valueCandidate[it]);
        break;
      case "customTextBlock7": // Available programming languages
        initValue.availabe_programming_language = parseArray(valueCandidate[it]);
        break;
      case "customText12":
        initValue.linkedin_url = valueCandidate[it] ?? "";
        break;
      case "employmentPreference":
        initValue.current_annual_income = valueCandidate[it] ?? "";
        break;
      default:
        break;
    }
  };

  R.forEach(transferValue, objectKeys);

  return initValue;
}