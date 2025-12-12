import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function HomePage({ setIsLogin }) {
  const [registerUsername, setRegisterUsername] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!registerUsername || !registerPassword) {
      alert("Please fill in all fields!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/register", {
        username: registerUsername,
        password: registerPassword,
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("username", response.data.username);
      setIsLogin(true);
      navigate("/posts");

      setRegisterUsername("");
      setRegisterPassword("");

      alert("Registered successfully!");
    } catch (error) {
      console.log("Register error:", error);
      alert("Registration failed! Username may already exist.");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!loginUsername || !loginPassword) {
      alert("Please fill in all fields!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/login", {
        username: loginUsername,
        password: loginPassword,
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("username", response.data.username);
      setIsLogin(true);
      navigate("/posts");

      setLoginUsername("");
      setLoginPassword("");
    } catch (error) {
      console.log("Login error:", error);
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="page auth-page">
      <div className="hero-block">
        <div className="hero-content">
          <p className="eyebrow">Discussion forum</p>
          <h1 className="headline">Sign in to start posting</h1>
          <p className="subhead">Create an account or log in to share posts and comments.</p>
        </div>
        <div className="hero-actions">
          <button onClick={() => navigate("/contact")} className="btn btn-ghost">
            Contact Us
          </button>
        </div>
      </div>

      <div className="auth-grid">
        <div className="panel glass">
          <div className="panel-heading">
            <p className="eyebrow">New here?</p>
            <h2>Create Account</h2>
            <p className="muted">
              Pick a username and password to unlock posting and commenting.
            </p>
          </div>

          <form onSubmit={handleRegister} className="form-grid">
            <label className="field">
              <span>Username</span>
              <input
                type="text"
                placeholder="janedoe"
                value={registerUsername}
                onChange={(e) => setRegisterUsername(e.target.value)}
                className="input"
                required
              />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                type="password"
                placeholder="••••••••"
                value={registerPassword}
                onChange={(e) => setRegisterPassword(e.target.value)}
                className="input"
                required
              />
            </label>

            <button type="submit" className="btn btn-primary">
              Create account
            </button>
          </form>
        </div>

        <div className="panel glass">
          <div className="panel-heading">
            <p className="eyebrow">Returning?</p>
            <h2>Login</h2>
            <p className="muted">Access your posts and pick up the discussion.</p>
          </div>

          <form onSubmit={handleLogin} className="form-grid">
            <label className="field">
              <span>Username</span>
              <input
                type="text"
                placeholder="janedoe"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                className="input"
                required
              />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                type="password"
                placeholder="••••••••"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="input"
                required
              />
            </label>

            <button type="submit" className="btn btn-secondary">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
