const Todo = require("../models/todoModel");

const todoCreateController = async (req, res) => {
  let {
    title,
    description,
    priority,
    date,
    checklist,
    status,
    category,
    owner,
  } = req.body;

  if (!title || !category || !owner) {
    return res.status(400).json({
      success: false,
      message: "Title, category, and owner are required",
    });
  }

  let newTodo = await Todo.create({
    title,
    description,
    priority,
    date,
    checklist,
    status,
    category,
    owner,
    image: req.file.path,
  });

  return res.status(201).json({
    success: true,
    message: "Todo created successfully",
    data: newTodo,
  });
};

module.exports = todoCreateController;
