const { v4: uuidv4 } = require("uuid");

let todos = {
  data: [
    { title: "hello", des: "my name is mughal", id: uuidv4() },
    { title: "gol", des: "my name is gol", id: uuidv4() },
  ],
};

const getTodos = (req, res) => {
  res.status(200).send(todos);
};

const postTodo = (req, res) => {
  const { title, des } = req.body;
  if (!title || !des) {
    return res
      ?.status(400)
      ?.send({ error: "invalid payload please submit title and description" });
  }

  if (typeof title !== "string" || typeof des !== "string") {
    return res?.status(400)?.send({
      error: "Title and description must be proper text strings, not numbers",
    });
  }

  newTodo = {
    title,
    des,
    id: uuidv4(),
  };

  todos?.data?.unshift(newTodo);
  res?.status(201)?.send({
    success: "todo created successfully!",
    todo: newTodo,
  });
};

const deleteTodo = (req, res) => {
  const { id } = req.params;

  const filteredTodo = todos?.data?.filter((t) => t?.id !== id);

  if (filteredTodo?.length < todos?.data?.length) {
    todos.data = filteredTodo;
    return res
      .status(201)
      .send({ success: `todo ${id} deleted successfully!` });
  }

  res.status(404).send({ error: `todo ${id} not found!` });
};

module.exports = { getTodos, postTodo, deleteTodo };
