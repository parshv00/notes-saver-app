import React, { useEffect, useState } from "react";
import { notesAPI } from "../api";
import NoteItem from "./NoteItem";
import NoteEditor from "./NoteEditor";

export default function NotesList({ user }) {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);

  const loadNotes = async () => {
    const data = await notesAPI.getAll();
    setNotes(data);
  };

  useEffect(() => {
    if (user) loadNotes();
  }, [user]);

  const handleCreate = async (payload) => {
    const newNote = await notesAPI.create(payload);
    setNotes([newNote, ...notes]);
  };

  const handleUpdate = async (id, payload) => {
    const updated = await notesAPI.update(id, payload);
    setNotes(notes.map((n) => (n._id === id ? updated : n)));
    setEditingNote(null);
  };

  const handleDelete = async (id) => {
    await notesAPI.remove(id);
    setNotes(notes.filter((n) => n._id !== id));
  };

  return (
    <div>
      <NoteEditor
        editingNote={editingNote}
        onCreate={handleCreate}
        onSave={handleUpdate}
        onCancel={() => setEditingNote(null)}
      />

      {notes.map((note) => (
        <NoteItem
          key={note._id}
          note={note}
          onEdit={() => setEditingNote(note)}
          onDelete={() => handleDelete(note._id)}
          onTogglePin={() =>
            handleUpdate(note._id, { pinned: !note.pinned })
          }
        />
      ))}
    </div>
  );
}
