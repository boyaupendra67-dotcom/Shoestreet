import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submitLogin = event => {
    event.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!/^[A-Z].{0,7}$/.test(password)) {
      setError("Password must start with a capital letter and be no more than 8 characters.");
      return;
    }

    setError("");
    navigate("/");
  };

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <span className="login-kicker">SHOESTREET ACCOUNT</span>
        <h1 id="login-title">Welcome back</h1>
        <p className="login-intro">Log in to continue your shopping journey.</p>

        <form className="login-form" onSubmit={submitLogin}>
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={event => {
              setEmail(event.target.value);
              setError("");
            }}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={event => {
              setPassword(event.target.value.slice(0, 8));
              setError("");
            }}
            placeholder="Example: Street12"
            maxLength={8}
            pattern="[A-Z].{0,7}"
            title="Password must start with a capital letter and be no more than 8 characters."
            autoComplete="current-password"
            required
          />

          {error && <p className="login-error" role="alert">{error}</p>}

          <button className="login-submit" type="submit">Login</button>
        </form>

        <p className="login-switch">New to ShoeStreet? <Link to="/register">Register now</Link></p>
      </section>
    </main>
  );
}