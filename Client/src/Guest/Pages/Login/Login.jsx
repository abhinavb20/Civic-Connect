import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
import { api } from "../../../api";
import AuthLayout from "../../../ui/AuthLayout";
import { useToast } from "../../../ui/Toast";
import styles from "./Login.module.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (event) => {
    event?.preventDefault();
    if (saving) return;

    const nextErrors = {};
    if (!email.trim()) nextErrors.email = "Enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!password.trim()) nextErrors.password = "Enter your password.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    try {
      const res = await api.post("/login", { email: email.trim(), password });
      const { role, id, name } = res.data || {};
      if (role === "admin") {
        sessionStorage.setItem("adminId", id);
        sessionStorage.setItem("adminName", name);
        navigate("/admin/");
      } else if (role === "user") {
        sessionStorage.setItem("userId", id);
        sessionStorage.setItem("userName", name);
        navigate("/user/");
      } else if (role === "authority") {
        sessionStorage.setItem("authorityId", id);
        sessionStorage.setItem("authorityName", name);
        navigate("/authority/");
      } else {
        toast.error("Sign in failed", "We couldn't determine your account type.");
      }
    } catch (err) {
      toast.error("Sign in failed", err.response?.data?.msg || "Check your credentials and try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your workspace to manage reports, track progress, and contribute to your community."
      sideTitle="One login. Three workspaces."
      sideText="Citizens file and track reports. Authorities resolve ward complaints. Administrators oversee the whole platform."
      sidePoints={[
        "Real-time tracking of every complaint",
        "Official responses, timestamped and public",
        "Ward-level accountability and metrics",
      ]}
    >
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className="cc-field">
          <label className="cc-label" htmlFor="login-email">
            <span><FiMail /> Email address</span>
          </label>
          <input
            id="login-email"
            type="email"
            className={`cc-input ${errors.email ? "is-invalid" : ""}`}
            placeholder="name@example.com"
            autoComplete="email"
            maxLength={80}
            value={email}
            onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: "" })); }}
          />
          {errors.email && <span className="cc-error">{errors.email}</span>}
        </div>

        <div className="cc-field">
          <label className="cc-label" htmlFor="login-password">
            <span><FiLock /> Password</span>
          </label>
          <div className="cc-input-wrap">
            <FiLock />
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              className={`cc-input ${errors.password ? "is-invalid" : ""}`}
              placeholder="Enter your password"
              autoComplete="current-password"
              maxLength={40}
              value={password}
              onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: "" })); }}
            />
            <button type="button" className="cc-input-action" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? "Hide password" : "Show password"}>
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
          {errors.password && <span className="cc-error">{errors.password}</span>}
        </div>

        <button type="submit" className="cc-btn cc-btn--primary cc-btn--block" disabled={saving}>
          {saving ? "Signing in…" : "Sign in"}
        </button>

        <p className={styles.foot}>
          New to Civic Connect? <Link to="/userregistration" className="cc-link">Create a citizen account</Link>
        </p>
        <p className={styles.footNote}>
          Authority and admin accounts are provisioned by your local body.
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;
