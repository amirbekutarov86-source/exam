const express = require("express");
const cors = require("cors");
require("dotenv").config();
const authRouter = require("./Author"); // bu sizning route faylingiz

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Router
app.use("/api", authRouter); // endpointga /api prefix qo‘shish yaxshi amaliyot

// Xatoliklarni aniqlash uchun default route
app.get("/", (req, res) => {
  res.send("Library loyihasi ishga tushdi ✅");
});

// Serverni ishga tushirish
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
