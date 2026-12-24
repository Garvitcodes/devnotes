// A row of tag buttons. selected = the active tag (null means "All")
export default function TagFilter({ tags, selected, onSelect }) {
  return (
    <div className="tag-filter">
      <button className={selected === null ? 'active' : ''} onClick={() => onSelect(null)}>All</button>
      {tags.map(tag => (
        <button key={tag} className={selected === tag ? 'active' : ''} onClick={() => onSelect(tag)}>
          #{tag}
        </button>
      ))}
    </div>
  );
}
