const Point = require("../models/Point");

exports.createPoint = async (req, res) => {
  try {
    const { name, description, coordinates } = req.body;
    const point = new Point({
      name,
      description,
      location: { type: "Point", coordinates }
    });
    await point.save();
    res.json(point);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getPoints = async (req, res) => {
  try {
    const points = await Point.find();
    res.json(points);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updatePoint = async (req, res) => {
  try {
    const { name, description, coordinates } = req.body;
    const point = await Point.findByIdAndUpdate(
      req.params.id,
      { name, description, location: { type: "Point", coordinates } },
      { new: true }
    );
    if (!point) return res.status(404).json({ error: "Point not found" });
    res.json(point);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// exports.deletePoint = async (req, res) => {
//   try {
//     const point = await Point.findByIdAndDelete(req.params.id);
//     if (!point) return res.status(404).json({ error: "Point not found" });
//     res.json({ message: "Point deleted" });
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// };

exports.getPointsInPolygon = async (req, res) => {
  try {
    const { coordinates } = req.body;

    if (!coordinates) {
      return res.status(400).json({ error: "Polygon coordinates required" });
    }
    
    const points = await Point.find({
      location: {
        $geoWithin: { $geometry: { type: "Polygon", coordinates } },
      },
    });
    res.json(points);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
