import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [orderBy, setOrderBy] = useState("created_at");
  const [searchTitle, setSearchTitle] = useState("");
  const [flagFilter, setFlagFilter] = useState("All");
  const [loading, setLoading] = useState(false);

  async function fetchPosts() {
    setLoading(true);

    let query = supabase
      .from("posts")
      .select("*")
      .order(orderBy, { ascending: false });

    if (searchTitle.trim() !== "") {
      query = query.ilike("title", `%${searchTitle}%`);
    }

    if (flagFilter !== "All") {
      query = query.eq("flag", flagFilter);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching posts:", error);
    } else {
      setPosts(data);
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderBy, flagFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchPosts();
  };

  return (
    <div className="page">
      <h1>BookHub Feed</h1>
      <p className="page-subtitle">
        Share reviews, ask questions, and discover new reads.
      </p>

      <div className="controls">
        <form onSubmit={handleSearchSubmit} className="search-form">
          <input
            placeholder="Search posts by title (e.g., 'Babel review')"
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
          />
          <button type="submit" className="button">
            Search
          </button>
        </form>

        <div className="control-row">
          <div className="control-group">
            <label>Sort by:</label>
            <select
              value={orderBy}
              onChange={(e) => setOrderBy(e.target.value)}
            >
              <option value="created_at">Newest</option>
              <option value="upvotes">Most upvoted</option>
            </select>
          </div>

          <div className="control-group">
            <label>Filter by type:</label>
            <select
              value={flagFilter}
              onChange={(e) => setFlagFilter(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Review">Review</option>
              <option value="Question">Question</option>
              <option value="Recommendation">Recommendation</option>
              <option value="Discussion">Discussion</option>
            </select>
          </div>
        </div>
      </div>

      {loading && <p>Loading posts...</p>}

      <div className="posts-grid">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
        {!loading && posts.length === 0 && (
          <p>No posts yet. Be the first to post!</p>
        )}
      </div>
    </div>
  );
}

