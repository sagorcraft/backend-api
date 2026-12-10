const Todo = require("../models/todoModel");

const todoCreateController = async (req, res) => {
  let { title, description, priority, date, checklist, status } = req.body;

  if (!title) {
    return res.status(400).json({
      success: false,
      message: "Title is required",
    });
  }

  let newTodo = await Todo.create({
    title,
    description,
    priority,
    date,
    checklist,
    status,
  });

  return res.status(201).json({
    success: true,
    message: "Todo created successfully",
    data: newTodo,
  });
};

module.exports = todoCreateController;
