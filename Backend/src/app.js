const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const imageRoutes = require("./routes/image.routes");
const threatRoutes = require("./routes/threat.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/images", imageRoutes);
app.use("/api/threats", threatRoutes);

module.exports = app;
