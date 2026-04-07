const User = require("../model/UserModel")
const jwt = require("jsonwebtoken")

const addUser = async (req, res) => {
    try {
        const { name } = req.body;
        const existingUser = await User.findOne({ name });
        if (existingUser) {
            return res.send({ message: "Username already exists." });
        }
        const data = await User.create(req.body);
        const token = jwt.sign({ id: data._id, role: data.roles[0] || "user" }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.send({ message: "User registered successfully", user: data, token });
    } catch (err) {
        res.send({ message: "Failed to create user.", error: err.message });
    }
};

const getUsers = async (req, res) => {
    try {
        const data = await User.find({});
        res.send(data);
    } catch (err) {
        res.send({ message: "Failed to fetch users.", error: err.message });
    }
};

const loginUser = async (req, res) => {
    try {
        const { name, password } = req.body;
        if (!name || !password) {
            return res.send({ message: "Name and password are required." });
        }
        const user = await User.findOne({ name, password });
        if (user) {
            const token = jwt.sign({ id: user._id, role: user.roles[0] || "user" }, process.env.JWT_SECRET, { expiresIn: '1d' });
            res.send({ message: "Login successful", user, token });
        } else {
            res.send({ message: "Invalid credentials" });
        }
    } catch (err) {
        res.send({ message: "Login failed.", error: err.message });
    }
};

module.exports = { addUser, getUser: getUsers, loginUser };

