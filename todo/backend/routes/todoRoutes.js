const express = require("express");
const {
  getTodos,
  postTodo,
  deleteTodo,
} = require("../controllers/todoController");
const router = express.Router();

router.get("/", getTodos);
router.post("/", postTodo);
router.delete("/:id", deleteTodo);

module.exports = router;
