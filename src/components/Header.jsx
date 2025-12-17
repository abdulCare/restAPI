export default function Header({ profile }) {
  return (
    <header id="header">
      <h1>My Blog</h1>
      <p id="intro">
        Welcome to the blog of <span id="unknown">{profile.blogOf}</span>
      </p>
    </header>
  );
}
