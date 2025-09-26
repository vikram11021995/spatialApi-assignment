const mongoose = require("mongoose");

const pointSchema = new mongoose.Schema({
  name: String,
  description: String,
  location: {
    type: {
      type: String,
      enum: ["Point"],
      required: true,
    },
    coordinates: {
      type: [Number], // [long, lat]
      required: true,
    },
  },
});

pointSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Point", pointSchema);

