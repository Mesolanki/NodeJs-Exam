const express = require('express');
const Task = require("../model/TaskModel")


const addTask = async (req, res) => {
    try {
        const data = await Task.create(req.body);
        res.send(data);
    } catch (err) {
        res.send({ message: "Failed to add task.", error: err.message });
    }
};

const getTasks = async (req, res) => {
    try {
        const data = await Task.find({});
        res.send(data);
    } catch (err) {
        res.send({ message: "Failed to fetch tasks.", error: err.message });
    }
};

const deleteTask = async (req, res) => {
    try {
        const Id = req.params.id;
        const data = await Task.findByIdAndDelete(Id);
        if (!data) {
            return res.send({ message: "Task not found." });
        }
        res.send({ message: "Task deleted successfully.", task: data });
    } catch (err) {
        res.send({ message: "Failed to delete task.", error: err.message });
    }
};

const updateTask = async (req, res) => {
    try {
        const Id = req.params.id;
        const data = await Task.findByIdAndUpdate(Id, req.body, { new: true });
        if (!data) {
            return res.send({ message: "Task not found." });
        }
        res.send({ message: "Task updated successfully.", task: data });
    } catch (err) {
        res.send({ message: "Failed to update task.", error: err.message });
    }
};

module.exports = { addTask, getTasks, deleteTask, updateTask };