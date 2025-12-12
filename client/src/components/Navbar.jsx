import { useNavigate } from "react-router-dom";

function Navbar({ isLogin, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      onLogout();
      navigate("/");
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand" onClick={() => navigate("/")}>
          <span className="navbar-logo">💬</span>
          <span className="navbar-title">Discussion Forum</span>
        </div>

        <div className="navbar-links">
          {!isLogin ? (
            <>
              <button onClick={() => navigate("/")} className="nav-link">
                Home
              </button>
              <button onClick={() => navigate("/contact")} className="nav-link">
                Contact
              </button>
            </>
          ) : (
            <>
              <button onClick={() => navigate("/posts")} className="nav-link">
                Posts
              </button>
              <button onClick={() => navigate("/contact")} className="nav-link">
                Contact
              </button>
              <button onClick={handleLogout} className="btn btn-sm btn-danger">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
