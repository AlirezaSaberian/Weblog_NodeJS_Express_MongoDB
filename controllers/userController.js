const passport = require("passport");
// const fetch = require("node-fetch");
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));

const User = require("../models/User");

exports.login = (req, res) => {
  res.set(
    "Cache-Control",
    "no-cache,private,no-store,must-revalidate,max-stale=0,post-check=0,pre-check=0",
  );
  res.render("login", {
    pageTitle: "Login to the administration section",
    path: "/login",
    message: req.flash("success_msg"),
    error: req.flash("error"),
  });
};

exports.handleLogin = async (req, res, next) => {
  if (!req.body["g-recaptcha-response"]) {
    req.flash("error", "CAPTCHA validation is required!");
    return res.redirect("/users/login");
  }

  const secretKey = process.env.CAPTCHA_SECRET;
  const verifyUrl = `https://google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${req.body["g-recaptcha-response"]}&remoteip=${req.connection.remoteAddress}`;

  const response = await fetch(verifyUrl, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded; charset=utf-8",
    },
  });

  const json = await response.json();
  if (json.success) {
    passport.authenticate("local", {
      failureRedirect: "/users/login",
      failureFlash: true,
    })(req, res, next);
  } else {
    req.flash("error", "There is a problem with CAPTCHA validation.");
    res.redirect("/users/login");
  }
};

exports.rememberMe = (req, res) => {
  if (req.body.remember) {
    req.session.cookie.originalMaxAge = 24 * 60 * 60 * 1000; // 1 day 24 hours
  } else {
    req.session.cookie.expire = null;
  }

  res.redirect("/dashboard");
};

exports.logout = (req, res, next) =>
  req.logout((err) => {
    req.session = null;
    if (err) return next(err);
    res.set(
      "Cache-Control",
      "no-cache,private,no-store,must-revalidate,max-stale=0,post-check=0,pre-check=0",
    );
    res.redirect("/users/login");
  });

exports.register = (req, res) => {
  res.render("register", {
    pageTitle: "New User Registration",
    path: "/register",
  });
};

exports.createUser = async (req, res) => {
  const errors = [];
  try {
    await User.userValidation(req.body);
    const { fullname, email, password } = req.body;

    const user = await User.findOne({ email });
    if (user) {
      errors.push({
        message: "A user with this email address is available!",
      });
      return res.render("register", {
        pageTitle: "New User Registration",
        path: "/register",
        errors,
      });
    }

    await User.create({ fullname, email, password });
    req.flash("success_msg", "Registration was successful.");
    res.redirect("/users/login");
  } catch (err) {
    console.log(err);
    err.inner.forEach((e) => {
      errors.push({ name: e.path, message: e.message });
    });
    return res.render("register", {
      pageTitle: "New User Registration",
      path: "/register",
      errors,
    });
  }
};
