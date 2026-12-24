const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let tasks = [
    {id: 1, title: 'Set up Raspberry Pi', status: "done"},
    {id: 2, title: 'Learn REST APIs', status: "in progress"},
];
let nextId = 3;

app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

app.get('/api/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        res.json(task);
    } else {
        res.status(404).json({ error: 'Task not found' });
    }
});

app.listen(3000, '0.0.0.0',() => {
    console.log('Server is running on port 3000');
});