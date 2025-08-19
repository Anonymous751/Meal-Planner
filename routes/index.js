var express = require("express");
var router = express.Router();

router.get("/", (req, res) => {
  res.render("index", { title: "Meal Planner Home" });
});
module.exports = router;
