export default function FooterPager({ page, totalPages, onPrev, onNext }) {
  const atStart = page <= 1;
  const atEnd = page >= totalPages;

  const prevStyle = atStart
    ? { background: "#555", color: "#aaa", cursor: "not-allowed" }
    : { background: "#000", color: "#fff", cursor: "pointer" };

  const nextStyle = atEnd
    ? { background: "#555", color: "#aaa", cursor: "not-allowed" }
    : { background: "#000", color: "#fff", cursor: "pointer" };

  return (
    <footer className="bottom-bar">
      <div className="nav-buttons">
        <button className="btn prev" onClick={onPrev} disabled={atStart} style={prevStyle}>
          Previous
        </button>
        <button className="btn next" onClick={onNext} disabled={atEnd} style={nextStyle}>
          Next »
        </button>
      </div>
      <div className="credit">
        Powered by <span>Abdul</span> · Page {page} of {totalPages}
      </div>
    </footer>
  );
}
