const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());



// MIDDLEWARE
app.use(express.json());
app.use(cors());

// ✅ STEP 4: ADD ROUTES HERE (BEFORE mongoose.connect)
app.use("/api/products", require("./routes/productRoutes"));

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/orders", require("./routes/orderRoutes")); 

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("API running...");
});
const PORT = 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(PORT, "127.0.0.1", () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Mongo error:", err);
  });
