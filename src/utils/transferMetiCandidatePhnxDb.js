// import * as R from "ramda";

// export default function transferMetiCandidatePhnxDb(
//   memberInformation,
//   truncate = false
// ) {
//   const initValue = {};

//   const objectKeys = R.keys(memberInformation);
//   const transferValue = (it) => {
//     switch (it) {
//       case "detailed_research":
//         initValue.customText32 = memberInformation[it] ?? "";
//         break;
//       case "language_proficiency":
//         initValue.customText27 = memberInformation[it] ?? "";
//         break;
//       case "programming_language":
//         initValue.customText26 = memberInformation[it] ?? "";
//         break;
//       case "experience_year":
//         initValue.customInt3 = memberInformation[it] ?? "";
//         break;
//       case "framework":
//         initValue.customText11 = memberInformation[it] ?? "";
//         break;
//       case "framework_year_experience":
//         initValue.customText19 = memberInformation[it] ?? "";
//         break;
//       case "extra_skills":
//         initValue.customText28 = memberInformation[it] ?? "M";
//         break;
//       case "internship":
//         initValue.customText37 = memberInformation[it] ?? "";
//         break;
//       case "test_date":
//         initValue.customText12 = memberInformation[it] ?? "";
//         break;
//       case "AI_experience":
//         initValue.customText34 = memberInformation[it] ?? "";
//         break;
//       case "submit_papers":
//         initValue.customTextBlock1 = memberInformation[it] ?? "";
//         break;
//       case "kaggle_account":
//         initValue.customText21 = memberInformation[it] ?? "";
//         break;
//       case "valid_passport":
//         initValue.customText3 = memberInformation[it] ?? "";
//         break;
//       case "confirm_dates":
//         initValue.customDate2 = memberInformation[it] ?? "";
//         break;
//       case "strength_share":
//         initValue.customText4 = memberInformation[it] ?? "";
//         break;
//       case "request":
//         initValue.customText15 = memberInformation[it] ?? "";
//         break;
//       case "reason":
//         initValue.customText16 = memberInformation[it] ?? "";
//         break;
//       case "visted_japan":
//         initValue.customText33 = memberInformation[it] ?? "";
//         break;
//       case "Kaggle_url":
//         initValue.customTextBlock5 = memberInformation[it] ?? "";
//         break;
//       case "Kaggle_competition":
//         initValue.customTextBlock6 = memberInformation[it] ?? "";
//         break;
//       case "Kaggle_notebook":
//         initValue.CustomComponent1 = memberInformation[it] ?? "";
//         break;
//       case "Kaggle_datasets":
//         initValue.CustomComponent2 = memberInformation[it] ?? "";
//         break;
//       case "Kaggle_discussion":
//         initValue.CustomComponent3 = memberInformation[it] ?? "";
//         break;
//       default:
//         break;
//     }
//   };

//   R.forEach(transferValue, objectKeys);

//   if (truncate === true) {
//     return R.reject(R.anyPass([R.isEmpty, R.isNil]))(initValue);
//   }
//   return initValue;
// }
