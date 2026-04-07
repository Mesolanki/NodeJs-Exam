const express = require("express")
const taskRoute = express.Router()
const { addTask, getTasks, deleteTask, updateTask } = require("../Controller/TaskController")
const { authenticate, authorizeAdmin } = require("../Middleware/authMiddleware")

taskRoute.get("/", authenticate, getTasks)
taskRoute.post("/add", authenticate, authorizeAdmin, addTask)
taskRoute.put("/:id", authenticate, authorizeAdmin, updateTask)
taskRoute.delete("/:id", authenticate, authorizeAdmin, deleteTask)

module.exports = taskRoute;
