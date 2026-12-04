const mongoose = require("mongoose");

const kamarSchema = new mongoose.Schema(
  {
    nomorKamar: { type: String, required: [true, "Nomor kamar wajib diisi"], trim: true },
    tipe: { type: String, enum: ["Reguler", "AC", "VIP"], default: "Reguler" },
    hargaSewa: { type: Number, required: [true, "Harga sewa wajib diisi"], min: 0 },
    fasilitas: { type: String, default: "Kasur, Lemari, Wi-Fi" },
    status: { type: String, enum: ["Tersedia", "Terisi"], default: "Tersedia" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Kamar", kamarSchema);
