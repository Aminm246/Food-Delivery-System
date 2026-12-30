import React, { FormEvent, useState } from "react";
import "./Login.css";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const { user, login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (username === "" || password === "") {
      setError("Please fill in both boxes.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await login(username, password);
      setPassword("");
    } catch (err) {
      // fetch throws a TypeError when the server cannot be reached
      if (err instanceof TypeError) {
        setError("Cannot reach the server.");
      } else if (err instanceof Error) {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }

  if (user) {
    return (
      <main className="login">
        <h1>Welcome, {user.name}!</h1>
      </main>
    );
  }

  return (
    <main className="login">
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Username:{" "}
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            Password:{" "}
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
        </div>
        <button type="submit">Log In</button>
      </form>
      {loading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}
    </main>
  );
}

export default Login;
