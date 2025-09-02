import styles from "./ResetPassword.module.scss";

export default [
  {
    type: "wrapper",
    className: styles.boxPassword,
    childFields: [
      {
        label: "Current Password",
        name: "old_password",
        type: "password",
        autoComplete: "current-password",
        textNote:
          "Password must be at least 8 to 50 characters long, including alphanumeric and special characters (!.?+$%#&*=@-_).",
        required: true,
      },
      {
        label: "Password",
        name: "new_password",
        type: "password",
        autoComplete: "new-password",
        textNote:
          "Password must be at least 8 to 50 characters long, including alphanumeric and special characters (!.?+$%#&*=@-_).",
        required: true,
      },
      {
        label: "Password confirmation (確認用)",
        name: "re_password",
        type: "password",
        autoComplete: "new-password",
        required: true,
        className: "mb-0",
      },
    ],
  },
];
