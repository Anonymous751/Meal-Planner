const express = require("express");
const path = require("path");
const mealsRouter = require("./routes/meals");
const indexRouter = require('./routes/index');
const connectDB = require("./config/db");

const app = express();

// Connect to MongoDB
connectDB();

// View engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/meals", mealsRouter);
app.use('/', indexRouter);


// 404 handler
app.use((req, res) => {
  res.status(404).render("404", { url: req.originalUrl });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render("error", { message: err.message, error: err });
});

module.exports = app;
