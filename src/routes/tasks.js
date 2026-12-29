const express = require("express");
const router = express.Router();

// In-memory task storage
let tasks = [];
let nextId = 1;

router.getAllTasks = () => tasks;

// GET - Retrieve all tasks
router.get("/", (req, res) => {
    res.status(200).json(tasks);
});

// GET - Retrieve a particular task
router.get("/:id", (req, res) => {

    const id = Number(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.status(200).json(task);
});


// GET - Render Edit Task page
router.get("/:id/edit", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }
    res.render("edit", { task });
});

// POST - Create a new task
router.post("/", (req, res) => {
    const { title, description } = req.body || {};
    // Validation
    if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            message: "Title is required"
        });
    }

    if (description !== undefined && typeof description !== "string") {
        return res.status(400).json({
            message: "Description must be a string"
        });
    }

    const newTask = {
        id: nextId++,
        title: title.trim(),
        description: description || "",
        completed: false
    };

    tasks.push(newTask);

    // Redirect for EJS form submission
    if (req.is("application/x-www-form-urlencoded")) {
        return res.redirect(303, "/");
    }
    // JSON response for REST API
    res.status(201).json(newTask);
});


// PUT - Update an existing task
router.put("/:id", (req, res) => {

    const id = Number(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    let { title, description, completed } = req.body || {};

    // Convert HTML form strings into booleans
    if (req.is("application/x-www-form-urlencoded")) {
        if (completed === "true") {
            completed = true;
        } else if (completed === "false") {
            completed = false;
        }
    }

    // Validation
    if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            message: "Title is required"
        });
    }

    if (typeof description !== "string") {
        return res.status(400).json({
            message: "Description must be a string"
        });
    }

    if (typeof completed !== "boolean") {
        return res.status(400).json({
            message: "Completed must be a boolean"
        });
    }

    // Update task
    task.title = title.trim();
    task.description = description;
    task.completed = completed;

    // Redirect for EJS form submission
    if (req.is("application/x-www-form-urlencoded")) {
        return res.redirect(303, "/");
    }
    // JSON response for REST API
    res.status(200).json(task);
});

// DELETE - Delete a task
router.delete("/:id", (req, res) => {

    const id = Number(req.params.id);

    const taskIndex = tasks.findIndex(t => t.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks.splice(taskIndex, 1);

    // Redirect for EJS form submission
    if (req.is("application/x-www-form-urlencoded")) {
        return res.redirect(303, "/");
    }

    // JSON response for REST API
    res.status(200).json({
        message: "Task deleted successfully"
    });
});

module.exports = router;
