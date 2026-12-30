const Todo = require("../models/todoModel");
const Category = require("../models/categoryModel");

const searchOwnerTodoController = async (req, res) => {
  try {
    let { search } = req.query;

    let ownerId = req.user._id;

    if (!search || !search.trim()) {
      let data = await Todo.find({ owner: ownerId }).populate([
        "category",
        "owner",
      ]);
      return res.status(200).json({
        success: true,
        data: data,
      });
    }

    let safeSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    let searchRegex = { $regex: safeSearch, $options: "i" };

    let matchedCategories = await Category.find({
      catName: searchRegex,
    });
    let categoryIds = matchedCategories.map((cat) => cat._id);

    let data = await Todo.find({
      owner: ownerId,
      $or: [
        { title: searchRegex },
        { description: searchRegex },
        { priority: searchRegex },
        { status: searchRegex },
        { "checklist.subtask": searchRegex },
        { category: { $in: categoryIds } },
      ],
    }).populate(["category", "owner"]);

    return res.status(200).json({
      success: true,
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = searchOwnerTodoController;
