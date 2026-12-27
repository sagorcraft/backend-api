const express = require("express");
const router = express.Router();

const adminMiddleware = require("../middleware/adminMiddleware");
const upload = require("../middleware/multerMiddleware");
const todoCreateController = require("../controllers/todoCreateController");
const getAllTodoController = require("../controllers/getAllTodoController");
const deleteTodoController = require("../controllers/deleteTodoController");
const updateTodoController = require("../controllers/updateTodoController");
const getTodoByPriorityController = require("../controllers/getTodoByPriorityController");
const searchTodoController = require("../controllers/searchTodoController");

router.post(
  "/create/todo",
  adminMiddleware,
  upload.single("photo"),
  todoCreateController,
);
router.get("/all/todo", getAllTodoController);
router.get("/all/todo/:priority", getTodoByPriorityController);
router.delete("/delete/todo/:id", deleteTodoController);
router.post("/update/todo/:id", upload.single("photo"), updateTodoController);
router.get("/searchtodo", searchTodoController);

module.exports = router;
