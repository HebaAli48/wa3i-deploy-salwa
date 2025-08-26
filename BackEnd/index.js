const express = require("express");
const app = express();
require("dotenv").config();
const bodyParser = require("body-parser");
const path = require("path");
const fs = require("fs");

const cors = require("cors");
const corsOptions = {
  origin: "*", // Allow all origins
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"], // All common HTTP methods
  allowedHeaders: ["Content-Type", "Authorization"], // Common headers
  credentials: false, // Set to true if you need to allow credentials
  optionsSuccessStatus: 200, // Some legacy browsers choke on 204
};

app.use(cors(corsOptions));
// DB connection
require("./db");
require("express-async-errors");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ Updated download route to handle nested paths
app.get("/download/*", (req, res) => {
  const relativeFilePath = req.params[0]; // Get everything after /download/
  const filePath = path.join(__dirname, relativeFilePath);

  // console.log("🚀 ~ app.get ~ filePath:", filePath);

  if (fs.existsSync(filePath)) {
    res.download(filePath, path.basename(filePath)); // Triggers download
  } else {
    res.status(404).json({ message: "File not found." });
  }
});

//Requiring Routes
const usersRouter = require("./src/routes/usersRoutes");
const eventsRouter = require("./src/routes/eventsRoutes");
const targetGroupsRouter = require("./src/routes/targetGroupRoutes");
const importantTopicGroupsRouter = require("./src/routes//importantTopicGroupRoutes");
const importantTopicRouter = require("./src/routes/importantTopicRoutes");
const awarenessToolsRouter = require("./src/routes/awarenessToolRoutes");
const researchesRouter = require("./src/routes/researchesRoutes");
const guidelineRouter = require("./src/routes/guidelineRoutes");
const safetyGuideRouter = require("./src/routes/safetyGuideRoutes");
const countryRouter = require("./src/routes/countryRoutes");
const governorateRouter = require("./src/routes/governorateRoutes");
const messageRouter = require("./src/routes/messageRoutes");
const sectionRouter = require("./src/routes/sectionLayoutsRoutes");
const roleRouter = require("./src/routes/roleRoutes");
const initializeGovernorates = require("./src/utils/initGovernorates");
const initializeTargetGroup = require("./src/utils/initTargetGroups");
const initializeRolesAndAdmin = require("./src/utils/initRolesAndAdminRecords");

// parsing incoming requests
app.use(express.json());
// app.use(express.urlencoded());

// app.use(express.urlencoded({ extended: false }));
// Use body-parser middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
// Routes
app.use("/users", usersRouter);
app.use("/events", eventsRouter);
app.use("/target-groups", targetGroupsRouter);
app.use("/important-topic-groups", importantTopicGroupsRouter);
app.use("/important-topics", importantTopicRouter);
app.use("/awareness-tools", awarenessToolsRouter);
app.use("/researches", researchesRouter);
app.use("/guidelines", guidelineRouter);
app.use("/safety-guides", safetyGuideRouter);
app.use("/country", countryRouter);
app.use("/governorate", governorateRouter);
app.use("/messages", messageRouter);
app.use("/sections", sectionRouter);
app.use("/roles", roleRouter);

// Global error handler
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).send({
    status: statusCode,
    message: err?.message || "Internal Server Error!",
    errors: err?.errors || [],
  });
});

app.listen(+process.env.PORT, (error) => {
  if (!error) {
    console.log(
      "Server is Successfully Running, and App is listening on port " +
        +process.env.PORT
    );
    initializeGovernorates(); // Initialize governorates
    initializeTargetGroup(); // Initialize Targetgroups
    initializeRolesAndAdmin(); // Initialize Roles and admin record
  } else console.log("Error occurred, server can't start", error);
});
