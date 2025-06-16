const Language = require("../models/language.model.js");


// Retrieve all Tutorials from the database (with condition).
exports.getAll = (req, res) => {
  const title = req.query.title;

  Language.getAll(title, (err, data) => {
    if (err)
      res.status(500).send({
        message:
          err.message || "Some error occurred while retrieving tutorials."
      });
    else res.send(data);
  });
};

