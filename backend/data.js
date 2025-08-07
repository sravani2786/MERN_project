// express
const express = require('express');

// obj
const app = express();
app.use(express.json());

let todo = [];

app.post('/todo', (req, res) => {
    const { title, description } = req.body;
    const new_todo = {
        id: todo.length + 1,
        title,
        description
    };
    todo.push(new_todo);  // <-- fixed here
    console.log(todo);
    res.status(200).json(new_todo);
});

const port = 3000;
app.listen(port, () => {
    console.log("port:", port);
});
