const Todo = require("../models/todoModel");

const deleteTodoController = async (req, res) => {
  let { id } = req.params;
  let { isImageDelete } = req.body;

  if (isImageDelete) {
    let data = await Todo.findOneAndUpdate(
      { _id: id },
      { image: "" },
      { new: true }
    );

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Image Deleted",
      data: data,
    });
  } else {
    let data = await Todo.deleteOne({ _id: id });

    if (data.deletedCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Todo Deleted",
    });
  }
};

module.exports = deleteTodoController;
