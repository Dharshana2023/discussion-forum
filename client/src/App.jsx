import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ContactPage from "./pages/ContactPage";
import PostsPage from "./pages/PostsPage";
import EditPostPage from "./pages/EditPostPage";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLogin(Boolean(token));
  }, []);

  useEffect(() => {
    const syncLoginState = (event) => {
      if (event.key === "token") {
        setIsLogin(Boolean(event.newValue));
      }
    };

    window.addEventListener("storage", syncLoginState);
    return () => window.removeEventListener("storage", syncLoginState);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setIsLogin(false);
  };

  return (
    <Router>
      <Navbar isLogin={isLogin} onLogout={handleLogout} />
      <div className="app-shell">
        <Routes>
          <Route
            path="/"
            element={
              isLogin ? (
                <Navigate to="/posts" replace />
              ) : (
                <HomePage setIsLogin={setIsLogin} />
              )
            }
          />
          <Route
            path="/posts"
            element={
              isLogin ? <PostsPage onLogout={handleLogout} /> : <Navigate to="/" replace />
            }
          />
          <Route
            path="/edit/:postId"
            element={
              isLogin ? <EditPostPage onLogout={handleLogout} /> : <Navigate to="/" replace />
            }
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
      