import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [bookAuthor, setBookAuthor] = useState("");
  const [genre, setGenre] = useState("");
  const [flag, setFlag] = useState("Review");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Title is required.");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase
      .from("posts")
      .insert({
        title,
        content,
        image_url: imageUrl || null,
        upvotes: 0,
        book_author: bookAuthor || null,
        genre: genre || null,
        flag,
      })
      .select()
      .single();

    setLoading(false);

    if (error) {
      console.error("Error creating post:", error);
      alert("Error creating post. Check console for details.");
      return;
    }

    navigate(`/posts/${data.id}`);
  };

  return (
    <div className="page">
      <h1>Add a Book Post</h1>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Post Title* (e.g., “Thoughts on ‘Babel’?”)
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
            placeholder="e.g., R.F. Kuang"
          />
        </label>

        <label>
          Genre
          <input
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            placeholder="e.g., Fantasy, Romance, Mystery"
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
            placeholder="Share your review, question, or hot take..."
          />
        </label>

        <label>
          Book Cover Image URL
          <input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://example.com/cover.jpg"
          />
        </label>

        <button
          type="submit"
          className="button primary"
          disabled={loading}
        >
          {loading ? "Posting..." : "Post to BookHub"}
        </button>
      </form>
    </div>
  );
}

