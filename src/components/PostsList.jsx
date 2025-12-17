import PostCard from "./PostCard";

export default function PostsList({ posts }) {
  if (!posts.length) {
    return (
      <article className="blog-card">
        <div className="card-body">
          <p>No posts found for this filter.</p>
        </div>
      </article>
    );
  }

  return (
    <>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </>
  );
}
