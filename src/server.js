// const express = require("express");
// const cors = require("cors");
// const bodyParser = require("body-parser");
// require("dotenv").config();

// const paymentRoutes = require("./routes/payment");

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// // Routes
// app.use("/api/payment", paymentRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const paymentRoutes = require("./routes/payment");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/payment", paymentRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
