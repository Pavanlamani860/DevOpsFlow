const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const tasksRouter = require("./routes/tasks");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));

// Static files
app.use(express.static(path.join(__dirname, "..", "public")));

// EJS configuration
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "views"));

// Homepage
app.get("/", (req, res) => {
  res.render("index", {
    tasks: tasksRouter.getAllTasks(),
  });
});

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
  });
});

// Task routes
app.use("/tasks", tasksRouter);

module.exports = app;
