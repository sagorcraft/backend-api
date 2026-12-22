const Todo = require("../models/todoModel");

const updateTodoController = async (req, res) => {
  let { id } = req.params;
  let data = "";

  if (req.file) {
    data = await Todo.findOneAndUpdate(
      { _id: id },
      {
        ...req.body,
        image: req.file.path,
      },
      {
        new: true,
      },
    );
  } else {
    data = await Todo.findOneAndUpdate({ _id: id }, req.body, {
      new: true,
    });
  }

  if (!data) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Todo Updated",
    data: data,
  });
};

module.exports = updateTodoController;
