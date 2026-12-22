const Todo = require("../models/todoModel");

const deleteTodoController = async (req, res) => {
    let {id} = req.params;

    let data = await Todo.deleteOne({_id : id});

    res.status(200).json({
        success: true,
        message : "Deleted"
    })
}


module.exports = deleteTodoController;