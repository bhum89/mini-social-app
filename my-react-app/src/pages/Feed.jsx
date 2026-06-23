import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios.js";
import "./Feed.css";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");
  const [image, setImage] = useState("");
  const [comment, setComment] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const user = localStorage.getItem("user") || "Anonymous";

  const handleAuthError = (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
      return true;
    }
    return false;
  };

  const getPosts = async () => {
    try {
      const res = await API.get("/post/feed");
      setPosts(res.data);
    } catch (err) {
      setError("Couldn't load the feed. Try refreshing.");
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  const createPost = async () => {
    if (!text && !image) {
      alert("Write something");
      return;
    }

    setLoading(true);
    try {
      await API.post("/post/create", { text, image ,user});
      setText("");
      setImage("");
      getPosts();
    } catch (err) {
      if (!handleAuthError(err)) alert("Post failed");
    } finally {
      setLoading(false);
    }
  };

  
  const likePost = async (id) => {
    try {
      await API.put(`/post/likes/${id}`,{user});
      getPosts();
    } catch (err) {
      if (!handleAuthError(err)) alert("Couldn't update like");
    }
  };

  const addComment = async (id) => {
    const text = comment[id];
    if (!text) return;

    try {
      await API.put(`/post/comment/${id}`, { text ,user});
      setComment({ ...comment, [id]: "" });
      getPosts();
    } catch (err) {
      if (!handleAuthError(err)) alert("Couldn't add comment");
    }
  };

  return (
    <div className="feed-page">
      <h2 className="feed-title">Feed</h2>

      <div className="create-post">
        <input
          className="create-post-input"
          placeholder="What's on your mind?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <input
          className="create-post-input"
          placeholder="Image URL (optional)"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <p className="create-post-hint">
          Paste a direct image link (right-click an image → "Copy image address"),
          not a page link.
        </p>
        <button className="create-post-button" onClick={createPost} disabled={loading}>
          {loading ? "Posting..." : "Create Post"}
        </button>
      </div>

      {error && <div className="feed-error">{error}</div>}

      <div className="post-list">
        {posts.map((post) => {
          const likes = post.likes || [];
          const userHasLiked = likes.includes(user);

          return (
            <div key={post._id} className="post-card">
              <div className="post-header">
                <div className="post-avatar">{post.user?.[0]?.toUpperCase() || "?"}</div>
                <h3 className="post-author">{post.user}</h3>
              </div>

              {post.text && <p className="post-text">{post.text}</p>}
              {post.image && (
                <img
                  className="post-image"
                  src={post.image}
                  alt=""
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              )}

              <div className="post-stats">
                <span>{likes.length} {likes.length === 1 ? "like" : "likes"}</span>
                <span>{post.comments.length} {post.comments.length === 1 ? "comment" : "comments"}</span>
              </div>

              <div className="post-actions">
                <button
                  className={`like-button ${userHasLiked ? "liked" : ""}`}
                  onClick={() => likePost(post._id)}
                >
                  {userHasLiked ? "♥ Liked" : "♡ Like"}
                </button>
              </div>

              <div className="comment-box">
                <input
                  className="comment-input"
                  placeholder="Write a comment..."
                  value={comment[post._id] || ""}
                  onChange={(e) =>
                    setComment({ ...comment, [post._id]: e.target.value })
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") addComment(post._id);
                  }}
                />
                <button
                  className="comment-button"
                  onClick={() => addComment(post._id)}
                >
                  Comment
                </button>
              </div>

              <div className="comment-list">
                {post.comments.map((c, index) => (
                  <p key={c._id || index} className="comment-item">
                    <span className="comment-author">{c.user}</span> {c.text}
                  </p>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}