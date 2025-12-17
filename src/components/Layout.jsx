export default function Layout({ left, right }) {
  return (
    <main className="container">
      <section className="left-column" id="posts">
        {left}
      </section>
      <aside className="right-column">{right}</aside>
    </main>
  );
}
