import { Link } from "react-router-dom";

export default function PopularPosts({ items }) {
  return (
    <div className="info-block popular-posts">
      <h3 className="info-title">Popular Posts</h3>
      <ul className="popular-list">
        {items.map((item) => (
          <li key={item.id}>
            <Link className="popular-item" to={`/post/${item.postId}`}>
              <img className="popular-thumb" src={item.thumbUrl} alt={item.name} />
              <div>
                <div className="popular-name">{item.name}</div>
                <div className="popular-sub">{item.sub}</div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
