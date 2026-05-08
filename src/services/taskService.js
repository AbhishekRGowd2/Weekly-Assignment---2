const taskRepository = require("../repositories/taskRepository");
const ApiError = require("../utils/ApiError");

const createTask = async (data) => {
  const existingTask = await taskRepository.findByTitle(data.title);

  if (existingTask) {
    throw new ApiError(400, "Task already exists");
  }

  return await taskRepository.createTask(data);
};

const getAllTasks = async () => {
  return await taskRepository.getAllTasks();
};

const getTaskById = async (id) => {
  const task = await taskRepository.getTaskById(id);

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  return task;
};

const updateTask = async (id, data) => {
  const task = await taskRepository.updateTask(id, data);

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  return task;
};

const deleteTask = async (id) => {
  const task = await taskRepository.deleteTask(id);

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  return task;
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
