const Todo = require('../models/todoModel');

const updateTodoController = async (req, res) => {
    let {id} = req.params;
    
    let data = await Todo.deleteOne({_id : id},req.body,{
        new : true
    });

    res.status(200).json({
        success: true,
        message : "Todo Updated"
    })
}

module.exports = updateTodoController;