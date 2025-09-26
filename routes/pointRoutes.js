const express = require("express");
const router = express.Router();
const pointController = require("../controllers/pointController");

router.post("/", pointController.createPoint);
router.get("/", pointController.getPoints);
router.put("/:id", pointController.updatePoint);
// router.delete("/:id", pointController.deletePoint);
router.post("/in-polygon", pointController.getPointsInPolygon);

module.exports = router;
