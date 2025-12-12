import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function PostsPage({ onLogout }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        onLogout?.();
        navigate("/");
        return;
      }

      const response = await axios.get("http://localhost:3000/posts", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts(response.data);
    } catch (error) {
      console.log("Fetch error:", error);
      alert(error?.response?.data?.error || "Failed to load posts");
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();

    if (!title || !description || !content) {
      alert("Please fill in all fields!");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:3000/posts",
        {
          title,
          description,
          content,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setTitle("");
      setDescription("");
      setContent("");
      fetchPosts();
      alert("Post created successfully!");
    } catch (error) {
      console.log("Create post error:", error);
      alert(error?.response?.data?.error || "Failed to create post!");
    }
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:3000/posts/${postId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPosts();
      alert("Post deleted successfully!");
    } catch (error) {
      console.log("Delete error:", error);
      alert(error?.response?.data?.error || "Failed to delete post! Only post owner can delete.");
    }
  };

  const handleEditPost = (postId) => {
    navigate(`/edit/${postId}`);
  };

  return (
    <div className="page content-page">
      <header className="header-bar">
        <div>
          <p className="eyebrow">Forum</p>
          <h1 className="headline">Discussion Posts</h1>
        </div>
      </header>

      <section className="panel glass create-card">
        <div className="panel-heading">
          <p className="eyebrow">Create</p>
          <h2>New post</h2>
          <p className="muted">Share an idea, question, or update with the community.</p>
        </div>
        <form onSubmit={handleCreatePost} className="form-grid three-col">
          <label className="field">
            <span>Title</span>
            <input
              type="text"
              placeholder="An interesting topic"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input"
              required
            />
          </label>
          <label className="field">
            <span>Short description</span>
            <textarea
              placeholder="A one-liner that hooks readers"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="input"
              rows={2}
              required
            />
          </label>
          <label className="field full-width">
            <span>Content</span>
            <textarea
              placeholder="Give more context, add examples, or outline steps"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="input"
              rows={4}
              required
            />
          </label>
          <div className="actions full-width">
            <button type="submit" className="btn btn-primary">
              Publish post
            </button>
          </div>
        </form>
      </section>

      <section className="posts-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Feed</p>
            <h2>All posts ({posts.length})</h2>
          </div>
          <button className="btn btn-ghost" onClick={fetchPosts}>
            Refresh
          </button>
        </div>

        {posts.length === 0 ? (
          <p className="muted">No posts yet. Start the first conversation.</p>
        ) : (
          <div className="posts-grid">
            {posts.map((post) => (
              <article key={post._id} className="panel post-card">
                <div className="post-header">
                  <div>
                    <p className="eyebrow">By {post.username}</p>
                    <h3>{post.title}</h3>
                    <p className="meta">{new Date(post.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="button-row">
                    <button
                      type="button"
                      onClick={() => handleEditPost(post._id)}
                      className="btn btn-secondary"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePost(post._id)}
                      className="btn btn-danger"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <p className="post-description">{post.description}</p>
                <p className="post-content">{post.content}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default PostsPage;
