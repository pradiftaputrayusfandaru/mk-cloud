const express = require("express");
const cors = require("cors");
const app = express();
const taskRoutes = require("./routes/taskRoutes");
    app.use(cors());
    app.use(express.json());
    app.use("/tasks", taskRoutes);
    const PORT = 3000;
    app.get("/", (req, res) => {
    res.send("Task Management API");
    });
    app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server berjalan pada port ${PORT}`);
});
```[cite: 4]

### Catatan Singkat
* **Indentasi (spasi di awal baris):** Di gambar, baris 5–13 terlihat menjorok ke dalam karena posisi *scroll*/tampilan editor, sedangkan baris 14 (`});`) rata kiri[cite: 4]. Kalau kamu ingin merapikannya agar lebih mudah dibaca, *middleware* (`app.use(...)`), `const PORT`, `app.get(...)`, dan `app.listen(...)` bisa disejajarkan rapi di level utama seperti baris 1–4.
* **Pastikan file rute ada:** Baris `require("./routes/taskRoutes")` mengarah ke file `routes/taskRoutes.js` (atau `routes/taskRoutes/index.js`) di dalam folder `backend`[cite: 4].

Apakah ada bagian dari `app.js` atau `taskRoutes` yang ingin kamu sesuaikan untuk proyekmu?