import { useState } from "react";
import "./App.css";

const RED_PASSWORD = "1784";
const Blue_PASSWORD = "3624";
const GREEN_PASSWORD = "5783";

function App() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [authenticated, setAuthenticated] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === RED_PASSWORD || password === Blue_PASSWORD || password === GREEN_PASSWORD) {
      setAuthenticated(true);
      setError("");
    } else {
      setError("パスワードが間違っています。");
    }
  };

  const handleBack = () => {
    setAuthenticated(false);
    setPassword("");
    setError("");
  };

  return (
    <div className="container">
      {!authenticated ? (
        <>
          <h1>トロッコ制御システム</h1>
          <div className="subheading">
            Please enter your password
          </div>
          <form onSubmit={handleSubmit}>
            <label htmlFor="password">ENTER PASSWORD:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
            />
            <input type="submit" value="ACCESS" />
            {error && <p className="error">{error}</p>}
          </form>
        </>
      ) : (
        <div className="success">
          <h1>認証完了！</h1>
          <button onClick={handleBack} className="back-btn">
            戻る
          </button>
        </div>
      )}
      <div className="footer">©2025 TransRail Systems</div>
    </div>
  );
}

export default App;
