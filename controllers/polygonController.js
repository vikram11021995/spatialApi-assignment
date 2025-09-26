const Polygon = require("../models/Polygon");

exports.createPolygon = async (req, res) => {
  try {
    const { name, description, coordinates } = req.body;
    const polygon = new Polygon({
      name,
      description,
      area: { type: "Polygon", coordinates }
    });
    await polygon.save();
    res.json(polygon);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getPolygons = async (req, res) => {
  try {
    const polygons = await Polygon.find();
    res.json(polygons);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updatePolygon = async (req, res) => {
  try {
    const { name, description, coordinates } = req.body;
    const polygon = await Polygon.findByIdAndUpdate(
      req.params.id,
      { name, description, area: { type: "Polygon", coordinates } },
      { new: true }
    );
    if (!polygon) return res.status(404).json({ error: "Polygon not found" });
    res.json(polygon);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// exports.deletePolygon = async (req, res) => {
//   try {
//     const polygon = await Polygon.findByIdAndDelete(req.params.id);
//     if (!polygon) return res.status(404).json({ error: "Polygon not found" });
//     res.json({ message: "Polygon deleted" });
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// };
