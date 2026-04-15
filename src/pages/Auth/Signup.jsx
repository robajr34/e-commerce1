import { useState } from "react";
import "./Signup.css";
import { Link } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [err, setErr] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('handlesubmit called')
    const userExist = users.find((user) => user.email === form.email);
    if (!userExist) {
      users.push(form);
      localStorage.setItem("users", JSON.stringify(users));
      console.log('created')
      setErr(false)
    } else {
      setErr(true)
    }
  };

  const isValid =
    form.fullName && form.email && form.password && form.confirmPassword;

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="login-header">
          <h1>Create an account</h1>
          <p>Sign up to get started today</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="John Doe"
              value={form.fullName}
              onChange={handleChange}
              autoComplete="name"
            />
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
            />
          </div>

          <div className="field">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={form.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
            />
          </div>

          <button
            type="submit"
            className="btn-login"
            disabled={!isValid}
            style={{ marginTop: "10px" }}
          >
            Create account
          </button>
        </form>

        <div className="divider">
          <span>or</span>
        </div>

        <div className="signup-row">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
