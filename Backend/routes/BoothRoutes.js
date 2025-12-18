const express = require("express");
const router = express.Router();
const BoothController = require("../controllers/BoothController");

router.post("/addbooth", BoothController.addBooth);

router.get("/getbooths", BoothController.getAllBooths);

router.get("/booth/:id", BoothController.getSingleBooth);

router.put("/booth/:id", BoothController.updateBooth);

router.delete("/booth/:id", BoothController.deleteBooth);

module.exports = router;
