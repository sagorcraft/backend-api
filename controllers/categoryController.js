const Category = require("../models/categoryModel");

const categoryController = async (req, res) => {
  let { catName, color, description, owner } = req.body;

  if (!catName || !owner) {
    return res.status(400).json({
      success: false,
      message: "Please fill the category Name and owner",
    });
  }

  let existingCategory = await Category.findOne({ catName });

  if (existingCategory) {
    return res.status(400).json({
      success: false,
      message: "This category already exists",
    });
  }

  await Category.create({
    catName,
    color,
    description,
    owner,
  });

  return res.status(201).json({
    success: true,
    message: "Category created successfully",
  });
};

module.exports = categoryController;
