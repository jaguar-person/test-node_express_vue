const isValidObjectId = require("mongoose").isValidObjectId;
const Todo = require("../models/todo");

const getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ deletedAt: null });
    res.status(200).json({ message: "Todos retrieved successfully", todos });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal server error" });
  }
};

const createTodo = async (req, res) => {
  if (req.body.content === undefined || req.body.content.trim() === "") {
    return res.status(400).json({ error: "Content is required" });
  }

  try {
    const todo = await Todo({
      content: req.body.content,
    }).save();
    res.json({ message: "Todo created successfully", todo });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal server error" });
  }
};

const updateTodo = async (req, res) => {
  const id = req.params.id;

  if (!isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid ID format" });
  }

  const todo = await Todo.findByIdAndUpdate(
    id,
    { completed: req.body.completed },
    { new: true },
  );

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }
  res.status(200).json({ message: "Todo updated successfully"});
};

const deleteTodo = async (req, res) => {
  const id = req.params.id;

  if (!isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid ID format" });
  }

  const deletedTodo = await Todo.findByIdAndUpdate(
    id,
    { deletedAt: new Date() },
    { new: true },
  );
  if (!deletedTodo) {
    return res.status(404).json({ error: "Todo not found" });
  }
  res.status(200).json({ message: "Todo deleted successfully" });
};

module.exports = {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo,
};
