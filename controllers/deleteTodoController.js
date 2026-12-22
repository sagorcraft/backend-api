const Todo = require("../models/todoModel");

const deleteTodoController = async (req, res) => {
    let {id} = req.params;

    let data = await Todo.deleteOne({_id : id});

    if (data.deletedCount === 0) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

    res.status(200).json({
        success: true,
        message : "Deleted"
    })
}


module.exports = deleteTodoController;