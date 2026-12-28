const fs = require("fs");
const { readSheet } = require("read-excel-file/node");
const mongoose = require("mongoose");
const Todo = require("../models/todoModel");

const headerMap = {
  title: "title",
  todotitle: "title",
  name: "title",
  task: "title",
  taskname: "title",

  description: "description",
  desc: "description",
  details: "description",

  priority: "priority",
  level: "priority",

  date: "date",
  duedate: "date",

  checklist: "checklist",
  subtasks: "checklist",

  status: "status",
  state: "status",

  category: "category",
  categoryid: "category",

  owner: "owner",
  ownerid: "owner",
  userid: "owner",

  image: "image",
  photo: "image",
};

const bulkUploadController = async (req, res) => {
  const filePath = req.file?.path;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an Excel file",
      });
    }

    const rows = await readSheet(filePath);

    if (!rows || rows.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Excel file is empty",
      });
    }

    const rawHeaders = rows[0];

    const mappedHeaders = rawHeaders.map((header) => {
      const cleanHeader = String(header || "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

      return headerMap[cleanHeader] || null;
    });

    const requiredFields = ["title", "category", "owner"];

    const missingFields = requiredFields.filter(
      (field) => !mappedHeaders.includes(field),
    );

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Required Excel columns are missing",
        missingFields,
      });
    }

    const todos = rows
      .slice(1)
      .filter((row) =>
        row.some((cell) => cell !== null && cell !== undefined && cell !== ""),
      )
      .map((row) => {
        const todo = {};

        mappedHeaders.forEach((field, index) => {
          if (!field) return;

          const value = row[index];

          if (value === null || value === undefined || value === "") {
            return;
          }

          if (field === "checklist") {
            if (typeof value === "string") {
              try {
                todo.checklist = JSON.parse(value);
              } catch {
                todo.checklist = value.split(",").map((item) => ({
                  subtask: item.trim(),
                  isCompleted: false,
                }));
              }
            } else {
              todo.checklist = value;
            }
          } else if (field === "priority" || field === "status") {
            todo[field] = String(value).trim().toLowerCase();
          } else if (field === "date") {
            const date = new Date(value);

            if (!isNaN(date.getTime())) {
              todo.date = date;
            } else {
              throw new Error(`Invalid date: ${value}`);
            }
          } else {
            todo[field] = String(value).trim();
          }
        });

        return todo;
      });

    if (todos.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid Todo data found",
      });
    }

    for (const todo of todos) {
      if (!todo.title || !todo.category || !todo.owner) {
        throw new Error("Title, category and owner are required");
      }

      if (
        !mongoose.Types.ObjectId.isValid(todo.category) ||
        !mongoose.Types.ObjectId.isValid(todo.owner)
      ) {
        throw new Error("Invalid category or owner ObjectId");
      }
    }

    const data = await Todo.insertMany(todos);

    return res.status(201).json({
      success: true,
      message: `${data.length} Todos uploaded successfully`,
      total: data.length,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  } finally {
    if (filePath) {
      await fs.promises.unlink(filePath).catch((error) => {
        if (error.code !== "ENOENT") {
          console.error("File deletion error:", error.message);
        }
      });
    }
  }
};

module.exports = bulkUploadController;
