import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Hardcoded credentials
  const validUser = "admin";
  const validPass = "0308";

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === validUser && password === validPass) {
      localStorage.setItem("user", username);
      navigate("/");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <main>
      <h1 className="page-title">Login</h1>

      <div className="card">
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>

          {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
      </div>
    </main>
  );
};

export default Login;