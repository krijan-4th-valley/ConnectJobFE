import styles from "./ConfirmEmail.module.scss";

export default [
  {
    type: "wrapper",
    className: styles.boxListField,
    childFields: [
      {
        label: "Email",
        name: "current_email",
        type: "email",
        autoComplete: "current-email",
        required: true,
      },
      {
        label: "Code",
        name: "code_confirm",
        type: "text",
        required: true,
        className: "mb-0",
      },
    ],
  },
];
