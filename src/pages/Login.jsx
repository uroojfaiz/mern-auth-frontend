import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { showError } from "../utils/swal";
import {
  GOOGLE_ICON, EyeIcon, Spinner, FloatingOrbs,
  styles, globalStyles, Label, Field, Divider,
} from "../components/UI";

export default function Login() {
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // Show error if redirected from failed Google login
  useState(() => {
    if (searchParams.get("error") === "google_failed") {
      showError("Google sign-in failed. Please try again.");
    }
  }, []);

  const handleLogin = async () => {
    if (!form.email || !form.password) {
      return showError("Please enter your email and password.");
    }
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      showError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = () => {
    setGoogleLoading(true);
    loginWithGoogle();
  };

  return (
    <div style={styles.container}>
      <style>{globalStyles}</style>
      <FloatingOrbs />
      <div style={styles.card}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", boxShadow: "0 8px 20px rgba(99,102,241,0.4)", fontSize: 22 }}>
            🔐
          </div>
          <h1 style={{ color: "#f1f5f9", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Welcome Back</h1>
          <p style={{ color: "#64748b", fontSize: 14 }}>Sign in to your account to continue</p>
        </div>

        {/* Google Button */}
        <button onClick={handleGoogle} style={styles.btnGoogle} disabled={googleLoading}>
          {googleLoading ? <Spinner /> : GOOGLE_ICON}
          {googleLoading ? "Redirecting..." : "Continue with Google"}
        </button>

        <Divider />

        {/* Email */}
        <Field>
          <Label>Email Address</Label>
          <input
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            style={styles.input}
            onFocus={e => e.target.style.borderColor = "#6366f1"}
            onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.12)"}
            onKeyDown={e => e.key === "Enter" && handleLogin()}
          />
        </Field>

        {/* Password */}
        <Field>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
            <Label>Password</Label>
            <span style={{ color: "#6366f1", fontSize: 12, cursor: "pointer" }}>Forgot password?</span>
          </div>
          <div style={{ position: "relative" }}>
            <input
              type={showPass ? "text" : "password"}
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              style={{ ...styles.input, paddingRight: 46 }}
              onFocus={e => e.target.style.borderColor = "#6366f1"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.12)"}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
            />
            <button onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#64748b", cursor: "pointer", padding: 0 }}>
              <EyeIcon show={showPass} />
            </button>
          </div>
        </Field>

        {/* Submit */}
        <button onClick={handleLogin} style={{ ...styles.btnPrimary, opacity: loading ? 0.7 : 1 }} disabled={loading}>
          {loading && <Spinner />}
          {loading ? "Signing in..." : "Sign In"}
        </button>

        <p style={{ textAlign: "center", color: "#64748b", fontSize: 14, marginTop: 24 }}>
          Don't have an account?{" "}
          <Link to="/signup" style={{ color: "#818cf8", fontWeight: 600, textDecoration: "none" }}>
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
