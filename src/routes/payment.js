// const express = require("express");
// const router = express.Router();
// const { initializePayment, verifyPayment } = require("../controllers/paymentController");

// // Start payment
// router.post("/initialize", initializePayment);

// // Verify payment
// router.get("/verify/:tx_ref", verifyPayment);

// module.exports = router;

const express = require("express");
const router = express.Router();
const { initializePayment, verifyPayment ,thankYou } = require("../controllers/paymentController");

router.post("/initialize", initializePayment);
router.get("/verify/:tx_ref", verifyPayment);
router.get("/thankyou",thankYou);
module.exports = router;
