import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { showError, showAccountCreated } from "../utils/swal";
import {
  GOOGLE_ICON, EyeIcon, Spinner, FloatingOrbs,
  styles, globalStyles, Label, Field, Divider,
} from "../components/UI";

const passwordStrength = (pass) => {
  if (!pass) return 0;
  let score = 0;
  if (pass.length >= 8) score++;
  if (/[A-Z]/.test(pass)) score++;
  if (/[0-9]/.test(pass)) score++;
  if (/[^A-Za-z0-9]/.test(pass)) score++;
  return score;
};

export default function Signup() {
  const { register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const strength = passwordStrength(form.password);
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#ef4444", "#f59e0b", "#3b82f6", "#10b981"][strength];

  const handleSignup = async () => {
    if (!form.name || !form.email || !form.password) {
      return showError("All fields are required.");
    }
    if (form.password !== form.confirm) {
      return showError("Passwords do not match.");
    }
    if (form.password.length < 6) {
      return showError("Password must be at least 6 characters.");
    }

    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      await showAccountCreated();
      navigate("/dashboard");
    } catch (err) {
      showError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = () => {
    setGoogleLoading(true);
    loginWithGoogle();
  };

  const passwordMatch = form.confirm && form.confirm === form.password;
  const passwordMismatch = form.confirm && form.confirm !== form.password;

  return (
    <div style={styles.container}>
      <style>{globalStyles}</style>
      <FloatingOrbs />
      <div style={styles.card}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "linear-gradient(135deg, #8b5cf6, #6366f1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", boxShadow: "0 8px 20px rgba(99,102,241,0.4)", fontSize: 22 }}>
            ✨
          </div>
          <h1 style={{ color: "#f1f5f9", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Create Account</h1>
          <p style={{ color: "#64748b", fontSize: 14 }}>Free forever. No credit card required.</p>
        </div>

        {/* Google */}
        <button onClick={handleGoogle} style={styles.btnGoogle} disabled={googleLoading}>
          {googleLoading ? <Spinner /> : GOOGLE_ICON}
          {googleLoading ? "Redirecting..." : "Sign up with Google"}
        </button>

        <Divider />

        {/* Name */}
        <Field>
          <Label>Full Name</Label>
          <input
            type="text"
            placeholder="John Doe"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            style={styles.input}
            onFocus={e => e.target.style.borderColor = "#6366f1"}
            onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.12)"}
          />
        </Field>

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
          />
        </Field>

        {/* Password */}
        <Field>
          <Label>Password</Label>
          <div style={{ position: "relative" }}>
            <input
              type={showPass ? "text" : "password"}
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              style={{ ...styles.input, paddingRight: 46 }}
              onFocus={e => e.target.style.borderColor = "#6366f1"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.12)"}
            />
            <button onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#64748b", cursor: "pointer", padding: 0 }}>
              <EyeIcon show={showPass} />
            </button>
          </div>
          {form.password.length > 0 && (
            <div style={{ marginTop: 10 }}>
              <div style={{ display: "flex", gap: 5, marginBottom: 5 }}>
                {[1,2,3,4].map(i => (
                  <div key={i} style={{ flex: 1, height: 3, borderRadius: 3, background: i <= strength ? strengthColor : "rgba(255,255,255,0.1)", transition: "background 0.3s" }} />
                ))}
              </div>
              <span style={{ color: strengthColor, fontSize: 12, fontWeight: 500 }}>{strengthLabel} password</span>
            </div>
          )}
        </Field>

        {/* Confirm Password */}
        <Field>
          <Label>Confirm Password</Label>
          <div style={{ position: "relative" }}>
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="••••••••"
              value={form.confirm}
              onChange={e => setForm({ ...form, confirm: e.target.value })}
              style={{
                ...styles.input,
                paddingRight: 46,
                borderColor: passwordMismatch ? "rgba(239,68,68,0.5)" : passwordMatch ? "rgba(16,185,129,0.5)" : "rgba(255,255,255,0.12)",
              }}
            />
            <button onClick={() => setShowConfirm(!showConfirm)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#64748b", cursor: "pointer", padding: 0 }}>
              <EyeIcon show={showConfirm} />
            </button>
            {passwordMatch && (
              <div style={{ position: "absolute", right: 44, top: "50%", transform: "translateY(-50%)", color: "#10b981", fontSize: 14, fontWeight: 700 }}>✓</div>
            )}
          </div>
        </Field>

        {/* Submit */}
        <button onClick={handleSignup} style={{ ...styles.btnPrimary, opacity: loading ? 0.7 : 1 }} disabled={loading}>
          {loading && <Spinner />}
          {loading ? "Creating account..." : "Create Account"}
        </button>

        <p style={{ textAlign: "center", color: "#64748b", fontSize: 14, marginTop: 24 }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#818cf8", fontWeight: 600, textDecoration: "none" }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
