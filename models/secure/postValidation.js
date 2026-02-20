const Yup = require("yup");
exports.schema = Yup.object().shape({
  thumbnail: Yup.object().shape({
    name: Yup.string().required("Thumbnail is required!"),
    size: Yup.number().max(
      3000000,
      "The size of the uploaded image should not exceed 3 MB!"
    ),
    mimetype: Yup.mixed().oneOf(
      ["image/jpeg", "image/png"],
      "Only jpeg and png extensions are supported!"
    ),
  }),
  title: Yup.string()
    .required("Post title is required!")
    .min(5, "Post title should not be less than 5 characters!")
    .max(100, "Post title should not be longer than 100 characters!"),
  body: Yup.string().required("New post must have content!"),
  status: Yup.mixed().oneOf(
    ["private", "public"],
    "Choose between public or private status!"
  ),
});
