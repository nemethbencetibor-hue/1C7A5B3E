// 1️⃣ Express betöltése
const express = require("express");

// 2️⃣ JSON adat betöltése
const butorok = require("./data/butorok.json");

// 3️⃣ Express app létrehozása
const app = express();

// 4️⃣ GET végpont, ami visszaküldi a bútorokat
app.get("/api/butorok", (req, res) => {
  res.json(butorok);
});

// 5️⃣ Szerver indítása a 3000-es porton
app.listen(3000, () => {
  console.log("✅ Szerver fut: http://localhost:3000/api/butorok");
});