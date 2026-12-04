const express = require("express");
const router = express.Router();
const Kamar = require("../models/Kamar");

router.get("/", async (req, res) => {
  try {
    const daftarKamar = await Kamar.find().sort({ createdAt: -1 });
    res.json({ sukses: true, jumlah: daftarKamar.length, data: daftarKamar });
  } catch (err) {
    res.status(500).json({ sukses: false, pesan: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const kamarBaru = await Kamar.create(req.body);
    res.status(201).json({ sukses: true, data: kamarBaru });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const kamarUpdate = await Kamar.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!kamarUpdate) return res.status(404).json({ sukses: false, pesan: "Kamar tidak ditemukan" });
    res.json({ sukses: true, data: kamarUpdate });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const kamarHapus = await Kamar.findByIdAndDelete(req.params.id);
    if (!kamarHapus) return res.status(404).json({ sukses: false, pesan: "Kamar tidak ditemukan" });
    res.json({ sukses: true, pesan: "Data kamar berhasil dihapus" });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: "ID kamar tidak valid" });
  }
});

module.exports = router;
