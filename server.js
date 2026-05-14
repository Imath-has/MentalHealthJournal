const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorHandler");

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Body parser middleware
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "🧠 Mental Health Journal API is running",
    version: "1.0.0",
    endpoints: {
      users: "/api/users",
      journals: "/api/journals",
      moods: "/api/moods",
    },
  });
});

// Routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/journals", require("./routes/journalRoutes"));
app.use("/api/moods", require("./routes/moodRoutes"));

// Error handler middleware (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
