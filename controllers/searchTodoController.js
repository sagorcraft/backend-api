const Todo = require("../models/todoModel");
const Category = require("../models/categoryModel");
const User = require("../models/userModels");

const searchTodoController = async (req, res) => {
  let { search } = req.query;

  if (!search || !search.trim()) {
    let data = await Todo.find({}).populate(["category", "owner"]);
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

  let matchedOwners = await User.find({
    $or: [{ fullName: searchRegex }, { email: searchRegex }],
  });
  let ownerIds = matchedOwners.map((user) => user._id);

  let data = await Todo.find({
    $or: [
      { title: searchRegex },
      { description: searchRegex },
      { priority: searchRegex },
      { status: searchRegex },
      { "checklist.subtask": searchRegex },
      { category: { $in: categoryIds } },
      { owner: { $in: ownerIds } },
    ],
  }).populate(["category", "owner"]);

  res.status(200).json({
    success: true,
    data: data,
  });
};

module.exports = searchTodoController;
