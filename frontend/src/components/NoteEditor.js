import React, { useEffect, useState } from "react";

export default function NoteEditor({
  onCreate,
  editingNote,
  onSave,
  onCancel,
}) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content || "");
      setTags((editingNote.tags || []).join(","));
    } else {
      setTitle(""); setContent(""); setTags("");
    }
  }, [editingNote]);

  const submit = (e) => {
    e.preventDefault();
    const payload = {
      title,
      content,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
    };

    if (editingNote) onSave(editingNote._id, payload);
    else onCreate(payload);
  };

  return (
    <div className="auth-card">
      <h3>{editingNote ? "Edit Note" : "Create Note"}</h3>
      <form onSubmit={submit}>
        <input placeholder="Title" required value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} />
        <input placeholder="Tags (comma separated)" value={tags} onChange={(e) => setTags(e.target.value)} />
        <button>{editingNote ? "Save" : "Add Note"}</button>
        {editingNote && <button type="button" onClick={onCancel}>Cancel</button>}
      </form>
    </div>
  );
}
