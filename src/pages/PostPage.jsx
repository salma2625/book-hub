import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

export default function PostPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(true);
  const [upvoting, setUpvoting] = useState(false);
  const [commentLoading, setCommentLoading] = useState(false);

  async function fetchPostAndComments() {
    setLoading(true);

    const [
      { data: postData, error: postError },
      { data: commentData, error: commentError },
    ] = await Promise.all([
      supabase.from("posts").select("*").eq("id", id).single(),
      supabase
        .from("comments")
        .select("*")
        .eq("post_id", id)
        .order("created_at", { ascending: true }),
    ]);

    if (postError) {
      console.error("Error fetching post:", postError);
    }
    if (commentError) {
      console.error("Error fetching comments:", commentError);
    }

    setPost(postData);
    setComments(commentData || []);
    setLoading(false);
  }

  useEffect(() => {
    fetchPostAndComments();
  }, [id]);

  const handleUpvote = async () => {
    if (!post) return;

    setUpvoting(true);

    const { data, error } = await supabase
      .from("posts")
      .update({ upvotes: post.upvotes + 1 })
      .eq("id", post.id)
      .select()
      .single();

    setUpvoting(false);

    if (error) {
      console.error("Error upvoting:", error);
      return;
    }

    setPost(data);
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setCommentLoading(true);

    const { data, error } = await supabase
      .from("comments")
      .insert({
        content: commentText,
        post_id: post.id,
      })
      .select()
      .single();

    setCommentLoading(false);

    if (error) {
      console.error("Error adding comment:", error);
      return;
    }

    setComments((prev) => [...prev, data]);
    setCommentText("");
  };

  const handleDeletePost = async () => {
    if (!window.confirm("Delete this post? This cannot be undone.")) return;

    const { error } = await supabase.from("posts").delete().eq("id", id);

    if (error) {
      console.error("Error deleting post:", error);
      alert("Error deleting post");
      return;
    }

    navigate("/");
  };

  if (loading) return <p>Loading post...</p>;
  if (!post) return <p>Post not found.</p>;

  return (
    <div className="page">
      <Link to="/" className="back-link">
        ← Back to feed
      </Link>

      <article className="post-full">
        <header>
          {post.flag && <span className="badge">{post.flag}</span>}
          <h1>{post.title}</h1>
          <p className="meta">
            {post.book_author && <span>{post.book_author} • </span>}
            {post.genre && <span>{post.genre} • </span>}
            {new Date(post.created_at).toLocaleString()} • 🔺 {post.upvotes}
          </p>
        </header>

        {post.image_url && (
          <img
            src={post.image_url}
            alt={post.title}
            className="post-image"
          />
        )}

        {post.content && <p className="content">{post.content}</p>}

        <div className="post-actions">
          <button
            onClick={handleUpvote}
            className="button"
            disabled={upvoting}
          >
            {upvoting ? "Upvoting..." : "Upvote"}
          </button>

          <Link to={`/posts/${post.id}/edit`} className="button secondary">
            Edit
          </Link>

          <button
            onClick={handleDeletePost}
            className="button danger"
          >
            Delete
          </button>
        </div>
      </article>

      <section className="comments-section">
        <h2>Comments</h2>

        <form onSubmit={handleAddComment} className="form">
          <textarea
            placeholder="Share your thoughts..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
          <button
            type="submit"
            className="button"
            disabled={commentLoading}
          >
            {commentLoading ? "Posting..." : "Add Comment"}
          </button>
        </form>

        <ul className="comments-list">
          {comments.map((c) => (
            <li key={c.id} className="comment">
              <p>{c.content}</p>
              <span className="meta">
                {new Date(c.created_at).toLocaleString()}
              </span>
            </li>
          ))}
          {comments.length === 0 && <p>No comments yet.</p>}
        </ul>
      </section>
    </div>
  );
}

