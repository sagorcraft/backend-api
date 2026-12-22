const Todo = require("../models/todoModel");

const getAllTodoController = async (req, res) => {
  let data = await Todo.find({}).populate(["category", "owner"]);

  res.status(200).json({
    success: true,
    data: data,
  });
};

module.exports = getAllTodoController;
