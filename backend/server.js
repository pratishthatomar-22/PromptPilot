const express = require('express'); //importing the package
const cors = require("cors");
require("dotenv").config(); //It reads the .env file and loads its variables into process.env.
const generationRoutes = require("./routes/generation.routes");
const savedRoutes = require("./routes/saved.routes");
const promptRoutes = require("./routes/prompt.routes");
const subscriptionRoutes = require("./routes/subscription.routes");

const authRoutes = require("./routes/auth.routes");
const aiRoutes = require("./routes/ai.routes");

const connectDB = require("./config/db")

const app = express(); //express() creates our Express application.

// Middlewares
app.use(cors());  //Our React frontend and Express backend will run on different ports. Without an appropriate CORS configuration, the browser may block cross-origin requests. For development, app.use(cors()) allows requests from any origin by default.
app.use(express.json()); //allows the server to read JSON request bodies.

// Routes
app.use("/api/auth", authRoutes);  //Now the complete API URL is for POST http://localhost:5000/api/auth/register
app.use("/api/ai", aiRoutes);
app.use("/api/generations", generationRoutes);
app.use("/api/saved", savedRoutes);
app.use("/api/prompts", promptRoutes);
app.use("/api/subscription", subscriptionRoutes);

// Test API
app.get("/", (req, res) => {   //creates our first GET API.
  res.send("PromptPilot Backend is running!");
});

const PORT = process.env.PORT || 5000;

// Start server after database connection
const startServer = async () => {
  try {
    await connectDB();  //We need to call our database connection function before starting the server.

    app.listen(PORT, () => {   //starts our server.
      console.log(`Server running on port ${PORT}`);
    });
  } catch(error){
    console.error("Server startup failed:",
      error.message);
      process.exit(1);
    }
  };
  startServer();