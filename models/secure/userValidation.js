const Yup = require("yup");
exports.schema = Yup.object().shape({
  fullname: Yup.string()
    .required("First and last name are required!")
    .min(4, "First and last name should not be less than 4 characters!")
    .max(255, "First and last name should not be longer than 255 characters!"),
  email: Yup.string()
    .email("Email field must be a valid Email!")
    .required("Email is required!"),
  password: Yup.string()
    .required("Password is required!")
    .min(4, "Password should not be less than 4 characters!")
    .max(255, "Password should not be longer than 255 characters!"),
  confirmPassword: Yup.string()
    .required("Repeat password is required!")
    .oneOf([Yup.ref("password"), null], "passwords are not the same!"),
});
