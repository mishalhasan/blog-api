// Express Setup
const express = require("express");
const app = express();

//Env Setup
require("dotenv").config();
const PORT = process.env.SERVER_PORT || 3000;

console.log("Starting Blog Post API...");

//Built-in express JSON parsing middleware
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.originalUrl}`);
  next();
});

//Route setup
const usersRoutes = require("./routes/users");
const postsRoutes = require("./routes/posts");
const healthRoute = require("./routes/health");
const apiDocs = require("./apiDocs");

app.use("/api/users", usersRoutes);
app.use("/api/posts", postsRoutes);
app.use("/health", healthRoute);

//Response for API Documentation
app.get("/", (req, res) => {
  res.json({
    message: apiDocs.title,
    info: apiDocs.info,
    baseUrl: apiDocs.baseUrl,
    endpoints: apiDocs.endpoints,
  });
});

//Unknown routes - 404
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    message: `Cannot ${req.method} ${req.originalUrl}`,
    availableRoutes: {
      users: [
        "GET /api/users",
        "GET /api/users/:id",
        "POST /api/users",
        "PUT /api/users/:id",
        "DELETE /api/users/:id",
      ],
      posts: [
        "GET /api/posts",
        "GET /api/posts/:id",
        "POST /api/posts",
        "PUT /api/posts/:id",
        "DELETE /api/posts/:id",
      ],
      other: ["GET /", "GET /health"],
    },
  });
});

//Error handling middleware
const errorHandler = require("./middleware/errorHandler.js");
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`\nAPI Documentation: http://localhost:${PORT}/`);
});
