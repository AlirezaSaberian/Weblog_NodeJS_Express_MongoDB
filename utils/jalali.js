const moment = require("jalali-moment");

exports.formatDate = (date) => {
  return moment(date).locale("en").format("D MMM YYYY");
};
