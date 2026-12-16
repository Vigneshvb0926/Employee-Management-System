const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const logger = require("./middleware/logger");
const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

//Built-in Middleware
app.use(cors());
app.use(express.json());
app.use(logger);

//Custom middleware
app.use("/api/employees", employeeRoutes);

//Default route
app.get("/", (req, res) => {
    res.send("Employee Management Backend is Running");
});

//Start Server after database connection
const startServer = async () => {
    try{
        await connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port $(PORT)`);
});

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();