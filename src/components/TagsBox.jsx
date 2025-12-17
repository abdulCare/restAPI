export default function TagsBox({ tags, activeTag, onTagSelect }) {
  const handleSelect = (tag) => {
    if (typeof onTagSelect === "function") {
      onTagSelect(tag);
    }
  };

  return (
    <div className="info-block tags-box">
      <h3>Tags</h3>
      <div className="tag-list">
        <a
          href="#"
          className={`tag${activeTag === null ? " active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            handleSelect(null);
          }}
        >
          All
        </a>
        {tags.map((tag) => {
          const isActive = activeTag === tag;
          return (
            <a
              href="#"
              key={tag}
              className={`tag${isActive ? " active" : ""}`}
              onClick={(e) => {
                e.preventDefault();
                handleSelect(tag);
              }}
            >
              {tag}
            </a>
          );
        })}
      </div>
    </div>
  );
}
