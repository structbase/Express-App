require("dotenv").config(); // Load environment variables from .env file
const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize the MongoDB client using the connection string from environment variables
const client = new MongoClient(process.env.MONGO_URI);

/**
 * Establishes a persistent connection to the MongoDB cluster.
 * Handled asynchronously to prevent blocking the server startup.
 */
async function connectDB() {
    try {
        await client.connect();
        console.log("Successfully connected to MongoDB");
    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1); // Exit process if DB connection is critical for the app
    }
}

connectDB();

// Health-check route to verify database connectivity
app.get("/", async (req, res) => {
    try {
        // Ping the database to ensure the connection is still active
        await client.db("admin").command({ ping: 1 });
        res.json({ message: "Successfully connected to the database!" });
    } catch (error) {
        res.status(500).json({ message: "Failed to connect to the database." });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
