require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const kamarRouter = require("./routes/kamar");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ pesan: "API RuangKos UTS PBP Aktif" });
});
app.use("/api/kamar", kamarRouter);

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Atlas terhubung ke database ruangkos_db");
    app.listen(PORT, () => console.log("Server berjalan di http://localhost:" + PORT));
  })
  .catch((err) => {
    console.error("Gagal koneksi MongoDB:", err.message);
    process.exit(1);
  });
