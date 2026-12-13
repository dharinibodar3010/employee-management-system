import React, { useState } from "react";
import { BriefcaseBusiness, LockKeyhole, Mail, Eye, EyeOff } from "lucide-react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    if (email.trim().toLowerCase() === "admin@ems.com" && password === "admin123") {
      setError("");
      onLogin();
    } else {
      setError("Invalid email or password. Please try again.");
    }
  }

  return (
    <main className="login-screen">
      <div className="login-decoration decoration-one" />
      <div className="login-decoration decoration-two" />
      <section className="login-panel">
        <div className="login-brand"><div className="brand-mark"><BriefcaseBusiness size={23} /></div><b>work<span>space</span></b></div>
        <div className="login-heading">
          <div className="login-eyebrow">ADMINISTRATOR PORTAL</div>
          <h1>Welcome back</h1>
          <p>Sign in to manage your people and workspace.</p>
        </div>
        <form onSubmit={submit} className="login-form">
          <label>Email address</label>
          <div className="login-input"><Mail size={18} /><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter email" required /></div>
          <label>Password</label>
          <div className="login-input"><LockKeyhole size={18} /><input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" required /><button className="password-toggle" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} title={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
          {error && <div className="form-error">{error}</div>}
          <button className="primary-button login-submit" type="submit">Sign in to dashboard</button>
        </form>
        <div className="login-demo"><b>Demo credentials</b><span>admin@ems.com</span><span>admin123</span></div>
        <p className="login-footer">© 2026 Workspace EMS. Demo application.</p>
      </section>
      <section className="login-aside">
        <div className="aside-content">
          <div className="aside-tag">PEOPLE. PROCESS. PROGRESS.</div>
          <h2>Everything your team needs, all in one place.</h2>
          <p>A clear view of your people, tasks and organization — designed to help your team do its best work.</p>
          <div className="aside-stat-row">
            <div><b>People</b><span>Employee directory</span></div>
            <div><b>Insights</b><span>Live overview</span></div>
            <div><b>Tasks</b><span>Team productivity</span></div>
          </div>
        </div>
      </section>
    </main>
  );
}
