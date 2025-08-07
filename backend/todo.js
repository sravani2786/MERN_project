// express importing
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// create express app
const app = express();
app.use(express.json()); // middleware to parse JSON
app.use(cors());         // enable CORS for frontend-backend communication

// connect to MongoDB with updated options
mongoose.connect('mongodb://localhost:27017/todo_database', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch((err) => console.error("MongoDB connection error:", err));

// Define schema and model
const todoschema = new mongoose.Schema({
    title: String,
    description: String
});

const todoModel = mongoose.model('todo', todoschema);

// Create (POST)
app.post('/todo', async (req, res) => {
    const { title, description } = req.body;

    try {
        const newtodo = new todoModel({ title, description });
        await newtodo.save();
        res.status(200).json(newtodo);
    } catch (error) {
        console.error("Error saving todo:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Read (GET)
app.get('/todo', async (req, res) => {
    try {
        const todo = await todoModel.find();
        res.json(todo);
    } catch (error) {
        console.error("Error fetching todos:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Update (PUT)
app.put('/todo/:id', async (req, res) => {
    const { title, description } = req.body;
    const id = req.params.id;

    try {
        const u_todo = await todoModel.findByIdAndUpdate(
            id,
            { title, description },
            { new: true } // return updated document
        );
        if (u_todo) {
            res.json(u_todo);
        } else {
            res.status(404).json({ message: "Todo not found" });
        }
    } catch (error) {
        console.error("Error updating todo:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Delete (DELETE)
app.delete('/todo/:id', async (req, res) => {
    try {
        const id = req.params.id;
        await todoModel.findByIdAndDelete(id);
        res.status(200).end();
    } catch (error) {
        console.error("Error deleting todo:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Start server
const port = 3000;
app.listen(port, () => {
    console.log("Server running on port:", port);
});
