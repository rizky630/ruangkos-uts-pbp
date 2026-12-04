import { useState, useEffect } from "react";

const API_URL = "http://localhost:3000/api/kamar";

export default function App() {
  const [daftarKamar, setDaftarKamar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pesan, setPesan] = useState(null);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    nomorKamar: "",
    tipe: "Reguler",
    hargaSewa: "",
    fasilitas: "Kasur, Lemari, Wi-Fi",
    status: "Tersedia",
  });

  const tampilkanPesan = (teks, tipe = "success") => {
    setPesan({ teks, tipe });
    setTimeout(() => setPesan(null), 3500);
  };

  // READ: Ambil semua data kamar dari MongoDB Atlas
  const ambilDataKamar = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const json = await res.json();
      if (json.sukses) {
        setDaftarKamar(json.data);
      }
    } catch (err) {
      tampilkanPesan("Gagal terhubung ke server backend (port 3000)", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    ambilDataKamar();
  }, []);

  const resetForm = () => {
    setForm({
      nomorKamar: "",
      tipe: "Reguler",
      hargaSewa: "",
      fasilitas: "Kasur, Lemari, Wi-Fi",
      status: "Tersedia",
    });
    setEditId(null);
  };

  // CREATE & UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, hargaSewa: Number(form.hargaSewa) };

    try {
      const url = editId ? API_URL + "/" + editId : API_URL;
      const method = editId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (json.sukses) {
        tampilkanPesan(
          editId ? "Data kamar berhasil diperbarui!" : "Kamar baru berhasil ditambahkan!"
        );
        resetForm();
        ambilDataKamar();
      } else {
        tampilkanPesan(json.pesan || "Terjadi kesalahan", "error");
      }
    } catch (err) {
      tampilkanPesan("Gagal menyimpan data ke server", "error");
    }
  };

  // Isi form untuk mode UPDATE
  const handleEdit = (kamar) => {
    setEditId(kamar._id);
    setForm({
      nomorKamar: kamar.nomorKamar,
      tipe: kamar.tipe,
      hargaSewa: kamar.hargaSewa,
      fasilitas: kamar.fasilitas,
      status: kamar.status,
    });
  };

  // DELETE
  const handleDelete = async (id, nomorKamar) => {
    if (!window.confirm("Yakin ingin menghapus Kamar " + nomorKamar + "?")) return;
    try {
      const res = await fetch(API_URL + "/" + id, { method: "DELETE" });
      const json = await res.json();
      if (json.sukses) {
        tampilkanPesan("Kamar " + nomorKamar + " berhasil dihapus!");
        ambilDataKamar();
      }
    } catch (err) {
      tampilkanPesan("Gagal menghapus data kamar", "error");
    }
  };

  const totalTersedia = daftarKamar.filter((k) => k.status === "Tersedia").length;
  const totalTerisi = daftarKamar.filter((k) => k.status === "Terisi").length;

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>RuangKos — Manajemen Kamar</h1>
          <p>Sistem Informasi Pengelolaan Kamar Kos (Full-Stack React + Express + MongoDB)</p>
        </div>
        <div className="badge-mhs">
          <strong>Mochammad Rizky Firdaus</strong>
          <div>NIM: 240511051 • TI24B</div>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Total Unit Kamar</span>
          <h2>{daftarKamar.length}</h2>
        </div>
        <div className="stat-card">
          <span>Kamar Tersedia</span>
          <h2 style={{ color: "#15803d" }}>{totalTersedia}</h2>
        </div>
        <div className="stat-card">
          <span>Kamar Terisi</span>
          <h2 style={{ color: "#b91c1c" }}>{totalTerisi}</h2>
        </div>
      </div>

      {pesan && (
        <div className={pesan.tipe === "error" ? "alert alert-error" : "alert alert-success"}>
          {pesan.teks}
        </div>
      )}

      <div className="main-grid">
        <div className="card">
          <h3>{editId ? "Edit Data Kamar" : "Tambah Kamar Baru"}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nomor Kamar</label>
              <input
                type="text"
                placeholder="Contoh: A-01"
                value={form.nomorKamar}
                onChange={(e) => setForm({ ...form, nomorKamar: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Tipe Kamar</label>
              <select
                value={form.tipe}
                onChange={(e) => setForm({ ...form, tipe: e.target.value })}
              >
                <option value="Reguler">Reguler</option>
                <option value="AC">AC</option>
                <option value="VIP">VIP</option>
              </select>
            </div>

            <div className="form-group">
              <label>Harga Sewa / Bulan (Rp)</label>
              <input
                type="number"
                placeholder="Contoh: 750000"
                value={form.hargaSewa}
                onChange={(e) => setForm({ ...form, hargaSewa: e.target.value })}
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label>Fasilitas</label>
              <textarea
                rows="2"
                value={form.fasilitas}
                onChange={(e) => setForm({ ...form, fasilitas: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Status Ketersediaan</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="Tersedia">Tersedia</option>
                <option value="Terisi">Terisi</option>
              </select>
            </div>

            <div className="btn-group">
              <button type="submit" className="btn btn-primary">
                {editId ? "Simpan Perubahan" : "+ Tambah Kamar"}
              </button>
              {editId && (
                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                  Batal
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="card">
          <h3>Daftar Kamar RuangKos</h3>
          {loading ? (
            <p>Memuat data kamar dari MongoDB Atlas...</p>
          ) : daftarKamar.length === 0 ? (
            <p style={{ color: "#64748b" }}>
              Belum ada data kamar. Silakan tambahkan kamar pertama melalui form di samping!
            </p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>No. Kamar</th>
                    <th>Tipe</th>
                    <th>Harga / Bulan</th>
                    <th>Fasilitas</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {daftarKamar.map((kamar) => (
                    <tr key={kamar._id}>
                      <td><strong>{kamar.nomorKamar}</strong></td>
                      <td><span className="pill pill-tipe">{kamar.tipe}</span></td>
                      <td>Rp {Number(kamar.hargaSewa).toLocaleString("id-ID")}</td>
                      <td>{kamar.fasilitas}</td>
                      <td>
                        <span
                          className={
                            kamar.status === "Tersedia"
                              ? "pill pill-tersedia"
                              : "pill pill-terisi"
                          }
                        >
                          {kamar.status}
                        </span>
                      </td>
                      <td>
                        <div className="aksi-cell">
                          <button className="btn btn-edit" onClick={() => handleEdit(kamar)}>
                            Edit
                          </button>
                          <button
                            className="btn btn-delete"
                            onClick={() => handleDelete(kamar._id, kamar.nomorKamar)}
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}