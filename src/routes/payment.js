

const express = require("express");
const router = express.Router();
const { initializePayment, verifyPayment ,thankYou, failed } = require("../controllers/paymentController");

router.post("/initialize", initializePayment);
router.get("/verify/:tx_ref", verifyPayment);
router.get("/failed", failed);
router.get("/thankyou",thankYou);
module.exports = router;
