const mongoose = require("mongoose");

const bcrypt = require("bcryptjs");

const { schema } = require("./secure/userValidation");

const userSchema = new mongoose.Schema({
  fullname: {
    type: String,

    required: [true, "First and last name are required."],

    trim: true,
  },

  email: { type: String, required: true, unique: true },

  password: { type: String, required: true, minlength: 4, maxlength: 255 },

  createdAt: { type: Date, default: Date.now },
});

userSchema.statics.userValidation = function (body) {
  return schema.validate(body, { abortEarly: false });
};

// userSchema.pre("save", function (next) {
//   let user = this;

//   if (!user.isModified("password")) return next();

//   bcrypt.hash(user.password, 10, (err, hash) => {
//     if (err) return next(err);

//     user.password = hash;
//     next();
//   });
// });

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  } catch (err) {
    throw err;
  }
});

// const User = mongoose.model("User", userSchema);
// module.exports = User;

module.exports = mongoose.model("User", userSchema);
