import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function LoginPage({ setIsLogin }) {
  const [registerUsername, setRegisterUsername] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const navigate = useNavigate();

  // ------------------------------------
  // REGISTER
  // ------------------------------------
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:3000/api/register", {
        username: registerUsername,
        password: registerPassword,
      });

      localStorage.setItem("token", response.data.token);
      setIsLogin(true);
      navigate("/forum");

      setRegisterUsername("");
      setRegisterPassword("");

      alert("Registered successfully!");
    } catch (error) {
      console.log("Register error:", error);
      alert("Registration failed!");
    }
  };

  // ------------------------------------
  // LOGIN
  // ------------------------------------
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:3000/api/login", {
        username: loginUsername,
        password: loginPassword,
      });

      localStorage.setItem("token", response.data.token);
      setIsLogin(true);
      navigate("/forum");

      setLoginUsername("");
      setLoginPassword("");
    } catch (error) {
      console.log("Login error:", error);
      alert("Invalid credentials!");
    }
  };

  return (
    <div style={styles.container}>
      <h1>Discussion Forum</h1>
      <div style={styles.formContainer}>
        <div>
          <h2>Register</h2>
          <form onSubmit={handleRegister} style={styles.form}>
            <input
              type="text"
              placeholder="Username"
              value={registerUsername}
              onChange={(e) => setRegisterUsername(e.target.value)}
              style={styles.input}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={registerPassword}
              onChange={(e) => setRegisterPassword(e.target.value)}
              style={styles.input}
              required
            />
            <button type="submit" style={styles.button}>
              Register
            </button>
          </form>
        </div>

        <div>
          <h2>Login</h2>
          <form onSubmit={handleLogin} style={styles.form}>
            <input
              type="text"
              placeholder="Username"
              value={loginUsername}
              onChange={(e) => setLoginUsername(e.target.value)}
              style={styles.input}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              style={styles.input}
              required
            />
            <button type="submit" style={styles.button}>
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  formContainer: {
    display: "flex",
    gap: "30px",
    marginBottom: "30px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #ddd",
    fontSize: "14px",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "14px",
  },
};

export default LoginPage;
