import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <Link to={`/posts/${post.id}`} className="post-card">
      <div className="post-card-header">
        {post.flag && <span className="badge">{post.flag}</span>}
        <h2 className="post-title">{post.title}</h2>
      </div>

      <p className="meta">
        {post.book_author && <span>{post.book_author} • </span>}
        {post.genre && <span>{post.genre} • </span>}
        {new Date(post.created_at).toLocaleString()} • 🔺 {post.upvotes}
      </p>
    </Link>
  );
}

