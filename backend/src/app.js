const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const adminRoutes = require("./routes/adminRoutes");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use("/api/v1/admin", adminRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "PrimeTrade Backend API Running",
  });
});

// routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

// swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

module.exports = app;