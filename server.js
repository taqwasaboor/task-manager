console.log("server.js is starting...");

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require ('cors');
const taskRoutes = require('./routes/taskRoutes');

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT|| 5000;
app.use (cors({
	origin: 'http://localhost:5173',
	methods: ['GET', 'POST', 'PUT', 'DELETE'],
	allowedHeaders: ['Content-Type'],
	credentials: true
}));
app.use(express.json()); // Middleware to parse JSON

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
	useNewUrlParser: true,
	useUnifiedTopology: true,
})
	.then(() => console.log('MongoDB connected'))
	.catch(err => console.error('MongoDB connection error:', err));

// Use task routes
app.use('/api/tasks', taskRoutes);

// Start server

app.listen(PORT, () => {
	console.log("Server running on port " + PORT);
});
