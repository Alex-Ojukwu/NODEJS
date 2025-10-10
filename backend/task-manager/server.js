require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// used an array for In-memory task storage
let tasks = [
  { id: 1, title: "Finish Angular Project", description: "Work on dashboard", dueDate: "2025-09-25", status: "pending" },
  { id: 2, title: "Write API Docs", description: "Document endpoints", dueDate: "2025-09-20", status: "done" }
];


app.get('/tasks', (req, res) => {
  res.json(tasks);
});


app.post('/tasks', (req, res) => {
  const { title, description, dueDate, status } = req.body;
  const newTask = {
    id: tasks.length + 1, 
    title,
    description,
    dueDate,
    status
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.get('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  task ? res.json(task) : res.status(404).json({ message: 'Not found' });
});


app.put('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, dueDate, status } = req.body;

  const task = tasks.find(t => t.id === parseInt(id));
  if (!task) return res.status(404).json({ message: "Task not found" });

  // Update fields
  task.title = title || task.title;
  task.description = description || task.description;
  task.dueDate = dueDate || task.dueDate;
  task.status = status || task.status;

  res.json(task);
});


app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const index = tasks.findIndex(t => t.id === parseInt(id));

  if (index === -1) return res.status(404).json({ message: "Task not found" });

  const deletedTask = tasks.splice(index, 1);
  res.json(deletedTask[0]);
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running at http://localhost:${PORT}`));
