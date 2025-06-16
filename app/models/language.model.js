const sql = require("./db.js");
const quires = require("../config/sqlQuires.js");

// constructor
const Language = function(tutorial) {
  this.title = tutorial.title;
  this.description = tutorial.description;
  this.published = tutorial.published;
};

Language.getAll = (title, result) => {
  let query = quires.SELECT_ALL_FROM_LANG;

  if (title) {
    query += ` ${quires.WHERE_TITLE_LIKE}'%${title}%'`;
  }

  sql.query(query, (err, res) => {
    if (err) {
      console.log("error: ", err);
      result(null, err);
      return;
    }

    console.log("tutorials: ", res);
    result(null, res);
  });
};


module.exports = Language;
