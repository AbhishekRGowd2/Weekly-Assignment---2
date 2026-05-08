const Task = require("../models/Task");

const createTask = (data) => Task.create(data);

const getAllTasks = () => Task.find();

const getTaskById = (id) => Task.findById(id);

const updateTask = (id, data) =>
  Task.findByIdAndUpdate(id, data, {
    new: true,
  });

const deleteTask = (id) => Task.findByIdAndDelete(id);

const findByTitle = (title) => Task.findOne({ title });

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  findByTitle,
};
