const express = require("express");
const router = express.Router();
const billingController = require("../controllers/billingController"); 
// Generate bill 
router.post("/create", billingController.createBill); 
// Get bill history 
router.get("/", billingController.getBills); 
module.exports = router;