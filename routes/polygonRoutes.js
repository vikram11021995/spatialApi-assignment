const express = require("express");
const router = express.Router();
const polygonController = require("../controllers/polygonController");

router.post("/", polygonController.createPolygon);
router.get("/", polygonController.getPolygons);
router.put("/:id", polygonController.updatePolygon);
// router.delete("/:id", polygonController.deletePolygon);

module.exports = router;
