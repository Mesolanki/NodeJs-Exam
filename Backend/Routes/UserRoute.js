const express = require("express")

const userRoute = express.Router()
const { addUser, getUser, loginUser } = require("../Controller/UserController")
const { authenticate, authorizeAdmin } = require("../Middleware/authMiddleware")

userRoute.post("/add", addUser)
userRoute.post("/login", loginUser)
userRoute.get("/", authenticate, authorizeAdmin, getUser)

module.exports = userRoute