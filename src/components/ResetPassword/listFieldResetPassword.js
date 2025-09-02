import styles from "./ResetPassword.module.scss";

export default [
  {
    type: "wrapper",
    className: styles.boxPassword,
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
        name: "reset_code",
        type: "text",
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
