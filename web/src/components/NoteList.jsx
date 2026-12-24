// Shows the notes, or a message when there are none
export default function NoteList({ notes, onDelete }) {
  if (notes.length === 0) return <p className="empty">No notes yet. Add one above.</p>;

  return (
    <ul className="note-list">
      {notes.map(note => (
        <li key={note.id} className="note">
          <strong>{note.title}</strong>
          {note.tags.map(tag => <span key={tag} className="tag">#{tag}</span>)}
          <button onClick={() => onDelete(note.id)} aria-label={`Delete ${note.title}`}>✕</button>
        </li>
      ))}
    </ul>
  );
}
