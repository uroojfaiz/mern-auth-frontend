import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { confirmLogout, showSuccess } from "../utils/swal";
import { FloatingOrbs, globalStyles, styles } from "../components/UI";

const LogoutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
    <polyline points="16 17 21 12 16 7"/>
    <line x1="21" y1="12" x2="9" y2="12"/>
  </svg>
);

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const result = await confirmLogout();
    if (result.isConfirmed) {
      await logout();
      showSuccess("You have been logged out successfully.");
      navigate("/login");
    }
  };

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })
    : "Just now";

  return (
    <div style={styles.container}>
      <style>{globalStyles}</style>
      <FloatingOrbs />
      <div style={{ ...styles.card, maxWidth: 460, textAlign: "center" }}>

        {/* Avatar */}
        <div style={{ position: "relative", display: "inline-block", marginBottom: 20 }}>
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              style={{ width: 90, height: 90, borderRadius: "50%", border: "3px solid rgba(99,102,241,0.5)", boxShadow: "0 0 30px rgba(99,102,241,0.4)" }}
            />
          ) : (
            <div style={{ width: 90, height: 90, borderRadius: "50%", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto", color: "#fff", fontSize: 34, fontWeight: 700, boxShadow: "0 0 30px rgba(99,102,241,0.4)" }}>
              {user?.name?.[0]?.toUpperCase()}
            </div>
          )}
          {user?.provider === "google" && (
            <div style={{ position: "absolute", bottom: 2, right: 2, background: "#fff", borderRadius: "50%", padding: 3, boxShadow: "0 2px 6px rgba(0,0,0,0.3)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
            </div>
          )}
        </div>

        {/* Status Badge */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.25)", borderRadius: 20, padding: "5px 14px", marginBottom: 20 }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#10b981", animation: "pulse 2s infinite" }} />
          <span style={{ color: "#10b981", fontSize: 12, fontWeight: 600 }}>Active Session</span>
        </div>

        <h2 style={{ color: "#f1f5f9", fontSize: 24, fontWeight: 700, marginBottom: 6 }}>
          Welcome back, {user?.name?.split(" ")[0]}! 👋
        </h2>
        <p style={{ color: "#64748b", fontSize: 14, marginBottom: 28 }}>{user?.email}</p>

        {/* Info Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 28 }}>
          {[
            { label: "Sign-in Method", value: user?.provider === "google" ? "Google" : "Email", icon: user?.provider === "google" ? "🔵" : "📧" },
            { label: "Account Status", value: "Active", icon: "✅" },
            { label: "Member Since", value: joinedDate, icon: "📅" },
            { label: "Current Plan", value: "Free Tier", icon: "⭐" },
          ].map((item, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "14px 16px", textAlign: "left" }}>
              <div style={{ fontSize: 18, marginBottom: 4 }}>{item.icon}</div>
              <div style={{ color: "#64748b", fontSize: 11, marginBottom: 3 }}>{item.label}</div>
              <div style={{ color: "#e2e8f0", fontSize: 14, fontWeight: 600 }}>{item.value}</div>
            </div>
          ))}
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          style={{ ...styles.btnPrimary, background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.25)", color: "#f87171", boxShadow: "none" }}
        >
          <LogoutIcon /> Log Out
        </button>
      </div>
    </div>
  );
}
