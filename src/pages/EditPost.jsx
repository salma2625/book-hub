import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { supabase } from "../supabaseClient";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [bookAuthor, setBookAuthor] = useState("");
  const [genre, setGenre] = useState("");
  const [flag, setFlag] = useState("Review");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function fetchPost() {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error("Error loading post:", error);
      } else if (data) {
        setTitle(data.title);
        setContent(data.content || "");
        setImageUrl(data.image_url || "");
        setBookAuthor(data.book_author || "");
        setGenre(data.genre || "");
        setFlag(data.flag || "Review");
      }

      setLoading(false);
    }

    fetchPost();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Title is required.");
      return;
    }

    setSaving(true);

    const { error } = await supabase
      .from("posts")
      .update({
        title,
        content,
        image_url: imageUrl || null,
        book_author: bookAuthor || null,
        genre: genre || null,
        flag,
      })
      .eq("id", id);

    setSaving(false);

    if (error) {
      console.error("Error updating post:", error);
      alert("Error updating post.");
      return;
    }

    navigate(`/posts/${id}`);
  };

  if (loading) return <p>Loading post...</p>;

  return (
    <div className="page">
      <Link to={`/posts/${id}`} className="back-link">
        ← Back to post
      </Link>

      <h1>Edit Post</h1>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Post Title*
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>

        <label>
          Book Author
          <input
            value={bookAuthor}
            onChange={(e) => setBookAuthor(e.target.value)}
          />
        </label>

        <label>
          Genre
          <input
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          />
        </label>

        <label>
          Post Type
          <select value={flag} onChange={(e) => setFlag(e.target.value)}>
            <option value="Review">Review</option>
            <option value="Question">Question</option>
            <option value="Recommendation">Recommendation</option>
            <option value="Discussion">Discussion</option>
          </select>
        </label>

        <label>
          Your Thoughts
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </label>

        <label>
          Book Cover Image URL
          <input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
        </label>

        <button
          type="submit"
          className="button primary"
          disabled={saving}
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}


