import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <article className="blog-card" data-post-id={post.id}>
      <figure className="card-media">
        <img src={post.imageUrl} alt="Blog cover" />
      </figure>

      <div className="card-body">
        <header className="card-header">
          <h2 className="post-title">{post.title}</h2>
          <p className="post-meta">
            <span className="meta-desc">{post.descPrefix}</span>
            <span className="meta-date">{post.date}</span>
          </p>
        </header>

        <p className="card-excerpt">{post.excerpt}</p>

        <div className="card-actions">
          <Link className="btn btn-outline btn-readmore" to={`/post/${post.id}`}>
            READ MORE »
          </Link>
          <Link className="comment-count" to={`/post/${post.id}#comments`}>
            Comments <span className="badge badge-square">{post.commentsCount ?? 0}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
