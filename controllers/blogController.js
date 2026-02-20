const Blog = require("../models/Blog");
const { truncate } = require("../utils/helpers");
const { formatDate } = require("../utils/jalali");

exports.getIndex = async (req, res) => {
  const page = +req.query.page || 1;
  const postPerPage = 3;
  try {
    const numberOfPosts = await Blog.find({
      status: "public",
    }).countDocuments();
    const posts = await Blog.find({ status: "public" })
      .sort({
        createdAt: "desc",
      })
      .skip((page - 1) * postPerPage)
      .limit(postPerPage);

    res.render("index", {
      pageTitle: "Weblog",
      path: "/",
      posts,
      truncate,
      formatDate,
      currentPage: page,
      nextPage: page + 1,
      previousPage: page - 1,
      hasNextPage: postPerPage * page < numberOfPosts,
      hasPreviousPage: page > 1,
      firstPage: 1,
      lastPage: Math.ceil(numberOfPosts / postPerPage),
    });
  } catch (err) {
    console.log(err);
    get500(req, res);
  }
};

exports.getSinglePost = async (req, res) => {
  try {
    const post = await Blog.findOne({ _id: req.params.id }).populate("user");
    if (!post) return res.redirect("/404");
    res.render("post", { pageTitle: post.title, path: "/post", post });
  } catch (err) {
    console.log(err);
    get500(req, res);
  }
};

exports.handleSearch = async (req, res) => {
  const page = +req.query.page || 1;
  const postPerPage = 3;
  try {
    const numberOfPosts = await Blog.find({
      status: "public",
      $text: { $search: req.body.search },
    }).countDocuments();

    const posts = await Blog.find({
      status: "public",
      $text: { $search: req.body.search },
    })
      .sort({
        createdAt: "desc",
      })
      .skip((page - 1) * postPerPage)
      .limit(postPerPage);

    res.render("index", {
      pageTitle: "Search Results",
      path: "/",
      posts,
      truncate,
      formatDate,
      currentPage: page,
      nextPage: page + 1,
      previousPage: page - 1,
      hasNextPage: postPerPage * page < numberOfPosts,
      hasPreviousPage: page > 1,
      firstPage: 1,
      lastPage: Math.ceil(numberOfPosts / postPerPage),
    });
  } catch (err) {
    console.log(err);
    get500(req, res);
  }
};
