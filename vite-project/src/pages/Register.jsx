import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    gender: "",
    password: "",
    mobile: "",
    address: ""
  });
  const [error, setError] = useState("");

  const updateField = event => {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: name === "password" ? value.slice(0, 8) : value }));
    setError("");
  };

  const submitRegister = event => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.gender || !form.password || !form.mobile.trim() || !form.address.trim()) {
      setError("Please complete all fields.");
      return;
    }

    if (!/^[A-Z].{0,7}$/.test(form.password)) {
      setError("Password must start with a capital letter and be no more than 8 characters.");
      return;
    }

    if (!/^\d{10}$/.test(form.mobile.trim())) {
      setError("Mobile number must contain exactly 10 digits.");
      return;
    }

    setError("");
    window.alert("Registration successful!");
    navigate("/login");
  };

  return (
    <main className="register-page">
      <section className="register-card" aria-labelledby="register-title">
        <span className="login-kicker">SHOESTREET ACCOUNT</span>
        <h1 id="register-title">Create account</h1>
        <p className="login-intro">Tell us a little about yourself.</p>

        <form className="register-form" onSubmit={submitRegister}>
          <label htmlFor="register-name">Full name</label>
          <input id="register-name" name="name" value={form.name} onChange={updateField} placeholder="Your name" autoComplete="name" />

          <label htmlFor="register-email">Email address</label>
          <input id="register-email" name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" autoComplete="email" />

          <label htmlFor="register-gender">Gender</label>
          <select id="register-gender" name="gender" value={form.gender} onChange={updateField}>
            <option value="">Select gender</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Non-binary">Non-binary</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>

          <label htmlFor="register-password">Password</label>
          <input id="register-password" name="password" type="password" value={form.password} onChange={updateField} placeholder="Example: Street12" maxLength={8} pattern="[A-Z].{0,7}" title="Password must start with a capital letter and be no more than 8 characters." autoComplete="new-password" />

          <label htmlFor="register-mobile">Mobile number</label>
          <input id="register-mobile" name="mobile" type="tel" value={form.mobile} onChange={updateField} placeholder="10-digit mobile number" maxLength={10} inputMode="numeric" autoComplete="tel" />

          <label htmlFor="register-address">Address</label>
          <textarea id="register-address" name="address" value={form.address} onChange={updateField} placeholder="Your delivery address" rows="3" />

          {error && <p className="login-error" role="alert">{error}</p>}
          <button className="login-submit" type="submit">Register</button>
        </form>

        <p className="login-switch">Already have an account? <Link to="/login">Log in</Link></p>
      </section>
    </main>
  );
}