import { useState } from 'react';

// A form that calls onCreate({ title, tags }) when submitted
export default function NoteForm({ onCreate }) {
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();                       // stop the browser reloading the page
    if (!title.trim()) return setError('Title is required');
    onCreate({
      title: title.trim(),
      tags: tags.split(',').map(t => t.trim().toLowerCase()).filter(Boolean),
    });
    setTitle('');
    setTags('');
    setError('');
  }

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Note title" />
      <input value={tags} onChange={e => setTags(e.target.value)} placeholder="tags, comma, separated" />
      <button type="submit">Add note</button>
      {error && <p role="alert" className="error">{error}</p>}
    </form>
  );
}
