import { useState } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import TagFilter from './components/TagFilter';

export default function App() {
  const [notes, setNotes] = useState([]);         // the only real state: the list of notes
  const [selectedTag, setSelectedTag] = useState(null);
  const [search, setSearch] = useState('');

  // Derived values: calculated on every render, never stored in state
  const allTags = [...new Set(notes.flatMap(n => n.tags))].sort();
  const visible = notes
    .filter(n => !selectedTag || n.tags.includes(selectedTag))
    .filter(n => n.title.toLowerCase().includes(search.toLowerCase()));

  function handleCreate({ title, tags }) {
    const note = { id: crypto.randomUUID(), title, tags };
    setNotes(prev => [note, ...prev]);            // new array: never mutate state
  }

  function handleDelete(id) {
    setNotes(prev => prev.filter(n => n.id !== id));
  }

  return (
    <main className="container">
      <h1>DevNotes</h1>
      <NoteForm onCreate={handleCreate} />
      <input className="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search…" />
      <TagFilter tags={allTags} selected={selectedTag} onSelect={setSelectedTag} />
      <NoteList notes={visible} onDelete={handleDelete} />
    </main>
  );
}
