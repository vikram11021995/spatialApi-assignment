const mongoose = require("mongoose");

const polygonSchema = new mongoose.Schema({
  name: String,
  description: String,
  area: {
    type: {
      type: String,
      enum: ["Polygon"],
      required: true,
    },
    coordinates: {
      type: [[[Number]]], 
      required: true,
    },
  },
});

polygonSchema.index({ area: "2dsphere" });

module.exports = mongoose.model("Polygon", polygonSchema);

