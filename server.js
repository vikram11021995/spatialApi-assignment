const express = require("express");
const mongoose = require("mongoose");
require('dotenv').config();

const pointRoutes = require("./routes/pointRoutes");
const polygonRoutes = require("./routes/polygonRoutes");

const app = express();
app.use(express.json());


// mongoose.connect("mongodb://localhost:27017/spatialdb", {
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB Error:", err));

// Routes
app.use("/api/points", pointRoutes);
app.use("/api/polygons", polygonRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

