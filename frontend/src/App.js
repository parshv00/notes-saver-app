// src/App.js
import { useEffect, useState } from "react";
import api from "./api";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load all notes on first render
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        setLoading(true);
        const res = await api.get("/notes"); // GET http://localhost:5000/api/notes
        console.log("GET /notes response:", res.data);
        setNotes(res.data || []);
        setError("");
      } catch (err) {
        console.error("GET /notes failed:", err.response?.data || err.message);
        setError("Failed to load notes. Check backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    try {
      setSaving(true);
      console.log("Sending POST /notes with:", { title, content });

      const res = await api.post("/notes", {
        title: title.trim(),
        content: content.trim(),
      }); // POST http://localhost:5000/api/notes

      console.log("POST /notes response:", res.data);

      // put new note on top
      setNotes((prev) => [res.data, ...prev]);
      setTitle("");
      setContent("");
      setError("");
    } catch (err) {
      console.error("POST /notes failed:", err.response?.data || err.message);
      setError("Failed to add note.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteNote = async (id) => {
    if (!window.confirm("Delete this note?")) return;

    try {
      await api.delete(`/notes/${id}`); // DELETE http://localhost:5000/api/notes/:id
      setNotes((prev) => prev.filter((note) => note._id !== id));
    } catch (err) {
      console.error(
        "DELETE /notes/:id failed:",
        err.response?.data || err.message
      );
      setError("Failed to delete note.");
    }
  };

  return (
    <div className="App">
      <h1>Notes Saver 📝</h1>

      <form className="note-form" onSubmit={handleAddNote}>
        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Note content"
          rows="4"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Add Note"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p>Loading notes...</p>
      ) : notes.length === 0 ? (
        <p>No notes yet. Add your first one!</p>
      ) : (
        <div className="notes-list">
          {notes.map((note) => (
            <div key={note._id} className="note-card">
              <div className="note-header">
                <h3>{note.title}</h3>
                <button onClick={() => handleDeleteNote(note._id)}>
                  Delete
                </button>
              </div>
              <p className="note-content">{note.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
