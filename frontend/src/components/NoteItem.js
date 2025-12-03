export default function NoteItem({ note, onDelete, onEdit, onTogglePin }) {
  return (
    <div className="note-item">
      <h3>{note.title}</h3>
      <p>{note.content}</p>

      <button onClick={onTogglePin}>
        {note.pinned ? "Unpin" : "Pin"}
      </button>
      <button onClick={onEdit}>Edit</button>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}
