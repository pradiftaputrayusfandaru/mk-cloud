import { useState } from "react";
import axios from "axios";

export default function TaskForm({ onTaskAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!title.trim()) {
      setErrorMsg("Judul task tidak boleh kosong.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:3000/tasks", {
        title: title.trim(),
        description: description.trim() || null,
        completed,
      });

      setTitle("");
      setDescription("");
      setCompleted(false);
      if (onTaskAdded) {
        onTaskAdded(res.data);
      }
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message || "Gagal menyimpan data ke server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Judul Task:</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Contoh: Belajar React Hooks"
        />
      </div>

      <div>
        <label>Deskripsi:</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Contoh: Latihan useState dan useEffect"
          rows={3}
        />
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
          />
          Selesai
        </label>
      </div>

      {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Menyimpan..." : "Simpan"}
      </button>
    </form>
  );
}