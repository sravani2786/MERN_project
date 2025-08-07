const express = require('express');
const app = express();

app.use(express.json());

const { MongoClient } = require('mongodb');
const server = new MongoClient('mongodb://localhost:27017/');
let todoCollection;

// CONNECT to MongoDB
const conn_db = async () => {
    try {
        await server.connect();
        const db = server.db('TODO');
        todoCollection = db.collection('todos');
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Database connection error:", error);
    }
};
conn_db();

// POST request to add todo
app.post('/todo', async (req, res) => {
    console.log("Request body:", req.body); // Add this line

    const { title, description } = req.body;

    if (!title || !description) {
        return res.status(400).json({ error: "Title and description are required" });
    }

    const newTodo = { title, description };

    try {
        const response = await todoCollection.insertOne(newTodo);
        res.status(201).json({
            acknowledgment: "Todo added successfully",
            id: response.insertedId
        });
    } catch (err) {
        console.log("Error in posting:", err);
        res.status(500).json({ error: "Failed to insert todo" });
    }
});

// Start the server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});