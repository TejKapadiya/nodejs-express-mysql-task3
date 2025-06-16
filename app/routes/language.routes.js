module.exports = app => {
  const language = require("../controllers/language.controller.js");

  var router = require("express").Router();

 
  // Retrieve all Tutorials
  router.get("/", language.getAll);

  

  app.use('/language', router);
};