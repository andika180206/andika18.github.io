const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public"))); // <-- Tambah ini

let profiles = [
  { id: 1, nama: "Andika", umur: 22, hobi: ["ngoding", "suporteran"], bio: "Pemuda yang suka IT dan streetwear." }
];

// API CRUD
app.post("/api/profiles", (req, res) => {
  const newProfile = {
    id: profiles.length + 1,
    nama: req.body.nama,
    umur: req.body.umur,
    hobi: req.body.hobi,
    bio: req.body.bio
  };
  profiles.push(newProfile);
  res.status(201).json(newProfile);
});

app.get("/api/profiles", (req, res) => res.json(profiles));

app.get("/api/profiles/:id", (req, res) => {
  const profile = profiles.find(p => p.id === parseInt(req.params.id));
  if (!profile) return res.status(404).json({ message: "Profile tidak ditemukan" });
  res.json(profile);
});

app.put("/api/profiles/:id", (req, res) => {
  const profile = profiles.find(p => p.id === parseInt(req.params.id));
  if (!profile) return res.status(404).json({ message: "Profile tidak ditemukan" });

  profile.nama = req.body.nama || profile.nama;
  profile.umur = req.body.umur || profile.umur;
  profile.hobi = req.body.hobi || profile.hobi;
  profile.bio = req.body.bio || profile.bio;

  res.json(profile);
});

app.delete("/api/profiles/:id", (req, res) => {
  const index = profiles.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Profile tidak ditemukan" });

  const deleted = profiles.splice(index, 1);
  res.json(deleted);
});

// Jalankan server
app.listen(PORT, () => console.log(`Server jalan di http://localhost:${PORT}`));
