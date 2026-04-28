require("dotenv").config();

const express = require('express');

const app = express();

// parsing middleware
app.use(express.json());

let todos = [
    { id: 1, task: 'Learn node.js', completed: false },
    { id: 2, task: 'Build CRUD API', completed: false },
];


app.get('/todos/active', (req, res) => {
    const activeTodos = todos.filter(t => t.completed === false);
    res.json(activeTodos);
});



app.get('/todos', (req, res) => {
    res.status(200).json(todos);

});


  
// app.post('/todos', (req, res) => {
//     const newTodos = { id: todos.length + 1, ...req.body };
//     todos.push(newTodos);
//     res.status(201).json(newTodos);
// });


app.post('/todos', (req, res) => {
    const { task, completed } = req.body;

    if (!task) {
        return res.status(400).json({ message: 'Task is required' });
    }

    const newTodo = {
        id: todos.length + 1,
        task,
        completed: completed ?? false
    };

    todos.push(newTodo);

    res.status(201).json(newTodo);
});


app.patch('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const todo = todos.find(t => t.id === id);

    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }

    // update only what is sent in req.body
    Object.assign(todo, req.body);

    res.status(200).json(todo);
});

app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const newTodos = todos.filter(t => t.id !== id);

    // check if anything was actually deleted
    if (newTodos.length === todos.length) {
        return res.status(404).json({ message: 'Todo not found' });
    }

    todos = newTodos;

    res.status(200).json({ message: 'Todo deleted successfully' });
});

app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(err.status || 500).json({
        message: err.message || "Something went wrong",
    });
});

const port = process.env.PORT || 4000;

app.listen(port, () => {
    console.log(`APP running on port ${port}`);
});