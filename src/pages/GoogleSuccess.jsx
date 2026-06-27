import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { showError, showSuccess } from "../utils/swal";

export default function GoogleSuccess() {
  const [searchParams] = useSearchParams();
  const { fetchMe } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      localStorage.setItem("token", token);
      fetchMe().then(() => {
        showSuccess("Signed in with Google successfully!");
        navigate("/dashboard");
      }).catch(() => {
        showError("Something went wrong. Please try again.");
        navigate("/login");
      });
    } else {
      showError("Google sign-in failed. Please try again.");
      navigate("/login?error=google_failed");
    }
  }, []);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)" }}>
      <div style={{ width: 48, height: 48, border: "3px solid rgba(99,102,241,0.3)", borderTop: "3px solid #6366f1", borderRadius: "50%", animation: "spin 0.7s linear infinite", marginBottom: 16 }} />
      <p style={{ color: "#94a3b8", fontSize: 15 }}>Completing Google sign-in...</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
