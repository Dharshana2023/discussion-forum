import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditPostPage({ onLogout }) {
  const { postId } = useParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPostDetails();
  }, [postId]);

  const fetchPostDetails = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`http://localhost:3000/posts/${postId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setPost(response.data);
      setTitle(response.data.title);
      setDescription(response.data.description);
      setContent(response.data.content);
      setLoading(false);
    } catch (error) {
      console.log("Fetch error:", error);
      alert(error?.response?.data?.error || "Failed to load post!");
      navigate("/posts");
    }
  };

  const handleUpdatePost = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:3000/posts/${postId}`,
        {
          title,
          description,
          content,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Post updated successfully!");
      navigate("/posts");
    } catch (error) {
      console.log("Update error:", error);
      alert(error?.response?.data?.error || "Failed to update post! Only the owner can edit.");
    }
  };

  const handleCancel = () => {
    navigate("/posts");
  };

  if (loading) {
    return (
      <div className="page content-page">
        <div className="panel glass">
          <p className="muted">Loading post...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page content-page">
      <header className="header-bar">
        <div>
          <p className="eyebrow">Edit</p>
          <h1 className="headline">Update post</h1>
        </div>
      </header>

      <section className="panel glass create-card">
        <div className="panel-heading">
          <p className="eyebrow">Post</p>
          <h2>Edit content</h2>
          <p className="muted">Change the title, description, or content.</p>
        </div>

        <form onSubmit={handleUpdatePost} className="form-grid">
          <label className="field">
            <span>Post title</span>
            <input
              type="text"
              placeholder="Post Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input"
              required
            />
          </label>

          <label className="field">
            <span>Post description</span>
            <textarea
              placeholder="Short summary"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="input"
              rows={2}
              required
            />
          </label>

          <label className="field">
            <span>Post content</span>
            <textarea
              placeholder="Full details"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="input"
              rows={6}
              required
            />
          </label>

          <div className="button-row">
            <button type="submit" className="btn btn-primary">
              Save changes
            </button>
            <button type="button" onClick={handleCancel} className="btn btn-ghost">
              Cancel
            </button>
          </div>
        </form>
      </section>

      {post && (
        <section className="panel post-preview">
          <div className="panel-heading">
            <p className="eyebrow">Preview</p>
            <h3>{title}</h3>
          </div>
          <p className="muted">By {post.username}</p>
          <p className="post-description">{description}</p>
          <p className="post-content">{content}</p>
        </section>
      )}
    </div>
  );
}

export default EditPostPage;
