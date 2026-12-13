import { useState } from "react";
import { login, register } from "../services/authService.js";

export default function Login({ onLogin }) {
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    setBusy(true);
    setError("");
    try {
      onLogin(await (isNew ? register : login)(body));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="auth">
      <aside>
        <strong className="brand">Clinic Queue</strong>
        <h1>Skip the waiting room.</h1>
        <p>Book a slot, get your token and watch your turn come closer from anywhere.</p>
      </aside>
      <form onSubmit={submit}>
        <h2>{isNew ? "Create your account" : "Welcome back"}</h2>
        {isNew && <label>Name<input name="name" required /></label>}
        <label>Email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" minLength={6} required /></label>
        {error && <p role="alert">{error}</p>}
        <button className="primary" disabled={busy}>{isNew ? "Create account" : "Log in"}</button>
        <button type="button" className="link" onClick={() => { setIsNew(!isNew); setError(""); }}>
          {isNew ? "I already have an account" : "New patient? Register"}
        </button>
      </form>
    </div>
  );
}
