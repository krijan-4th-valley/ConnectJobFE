// import * as R from "ramda";

// export default function transferMetiCandidate(
//   memberInformation,
//   truncate = false
// ) {
//   const initValue = {};

//   const objectKeys = R.keys(memberInformation);
//   const transferValue = (it) => {
//     switch (it) {
//       // ---------------------------------------METI--------------------------------------------------------
//       case "detailed_research":
//         initValue.customText32 = memberInformation[it] ?? "";
//         break;
//       case "language_proficiency":
//         initValue.customText3 = memberInformation[it] ?? "";
//         break;
//       case "experience_year":
//         initValue.customText15 = memberInformation[it] ?? "";
//         break;
//       case "framework_year_experience":
//         initValue.customText19 = memberInformation[it] ?? "";
//         break;
//       case "extra_skills":
//         initValue.customText28 = memberInformation[it] ?? "M";
//         break;
//       case "internship":
//         initValue.customText37 =
//           memberInformation[it].map((data) => data.value) ?? "";
//         break;
//       case "internship_other":
//         initValue.customText26 = memberInformation[it] ?? "";
//         break;
//       case "AI_experience":
//         initValue.customText34 =
//           memberInformation[it].map((data) => data.value) ?? "";
//         break;
//       case "AI_experience_other":
//         initValue.customText36 = memberInformation[it] ?? "";
//         break;
//       case "kaggle_account":
//         initValue.customText23 = memberInformation[it] ?? "";
//         break;
//       case "share_personality":
//         initValue.customText11 = memberInformation[it] ?? "";
//         break;
//       case "Kaggle_url":
//         initValue.customText4 = memberInformation[it] ?? "";
//         break;
//       case "Kaggle_competition":
//         initValue.customText33 = memberInformation[it] ?? "";
//         break;
//       case "Kaggle_notebook":
//         initValue.customText12 = memberInformation[it] ?? "";
//         break;
//       case "Kaggle_datasets":
//         initValue.customText16 = memberInformation[it] ?? "";
//         break;
//       case "Kaggle_discussion":
//         initValue.customText27 = memberInformation[it] ?? "";
//         break;
//       case "paper1":
//         initValue.customTextBlock4 = memberInformation[it] ?? "";
//         break;
//       case "paper2":
//         initValue.customTextBlock5 = memberInformation[it] ?? "";
//         break;
//       case "paper3":
//         initValue.customTextBlock6 = memberInformation[it] ?? "";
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
