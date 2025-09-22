const express = require("express");
const app = express();
const PORT = process.env.PORT || 2610;

const todosArr = [
  {
    id: 1,
    task: "I want to complete the Node.js course",
    tags: ["NodeJs", "JavaScript"],
    status: "todo",
  },
  {
    id: 2,
    task: "I'm learning the NodeJs'",
    tags: ["JavaScript"],
    status: "doing",
  },
  {
    id: 3,
    task: "I completed the NodeJs course",
    tags: ["NodeJs"],
    status: "done",
  },
];

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to learn express");
});

app.get("/todos", (req, res) => {
  res.json(todosArr);
});

app.get("/todos/:id", (req, res) => {
  // res.send(req.params);
  // res.send(req.query);
  const todoId = parseInt(req.params.id);
  const todo = todosArr.find((t) => {
    return t.id === todoId;
  });
  res.json(todo);
});

app.post("/todos", (req, res) => {
  const todo = req.body;

  if (!todo.tags) {
    return res.status(400).json({ message: "Task are required" });
  }
  if (!todo.task) {
    return res.status(400).json({ message: "Task is required" });
  }
  if (!todo.task) {
    return res.status(400).json({ message: "status is required" });
  }

  const newTodo = {
    id: todosArr[todosArr.length - 1].id + 1,
    task: todo.task,
    tags: todo.tags,
    status: todo.send,
  };
  todosArr.push(newTodo);
  res.status(200).json(todo);
});

app.put("/todos/:id", (req, res) => {
  const todoId = parseInt(req.params.id);
  console.log(todoId, typeof todoId);
  const { task, tags, status } = req.body;

  const todoIndex = todosArr.findIndex((t) => t.id === todoId);
  console.log(todoIndex);
  if (todoIndex === -1) {
    return res.status(404).json({ message: "Todo Id not found" });
  }

  if (tags) {
    todosArr[todoIndex].tags = tags;
  }
  if (task) {
    todosArr[todoIndex].task = task;
  }
  if (status) {
    todosArr[todoIndex].status = status;
  }

  res.json(todosArr[todoIndex]);
});

app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const todoIndex = todosArr.findIndex((t) => t.id === id);

  if (todoIndex === -1) {
    return res.status(404).json({ message: "Todo Id not found" });
  }

  todosArr.splice(todoIndex, 1);
  res.json({ message: "Todo deleted successfully" });
});

app.listen(PORT, () => {
  console.log("Server is running on PORT 2610...");
});
