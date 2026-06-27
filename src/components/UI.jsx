export const GOOGLE_ICON = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

export const EyeIcon = ({ show }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    {show ? (
      <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
    ) : (
      <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>
    )}
  </svg>
);

export const Spinner = () => (
  <div style={{ width: 18, height: 18, border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
);

export const FloatingOrbs = () => (
  <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
    {[
      { w: 400, h: 400, top: "-10%", left: "-10%", color: "rgba(99,102,241,0.15)", delay: "0s", dur: "8s" },
      { w: 300, h: 300, top: "60%", right: "-5%", color: "rgba(139,92,246,0.12)", delay: "2s", dur: "10s" },
      { w: 250, h: 250, top: "30%", left: "60%", color: "rgba(59,130,246,0.1)", delay: "4s", dur: "12s" },
    ].map((orb, i) => (
      <div key={i} style={{ position: "absolute", width: orb.w, height: orb.h, top: orb.top, left: orb.left, right: orb.right, borderRadius: "50%", background: orb.color, filter: "blur(60px)", animation: `float ${orb.dur} ease-in-out infinite alternate`, animationDelay: orb.delay }} />
    ))}
  </div>
);

export const globalStyles = `
  @keyframes float { 0% { transform: translate(0,0) scale(1); } 100% { transform: translate(20px,30px) scale(1.05); } }
  @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.6; } }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }
  input { font-family: inherit; }
  input:-webkit-autofill { -webkit-box-shadow: 0 0 0 30px rgba(15,23,42,1) inset !important; -webkit-text-fill-color: #e2e8f0 !important; }
  .swal2-popup { border: 1px solid rgba(255,255,255,0.1) !important; border-radius: 16px !important; }
  .swal2-title { font-family: 'Inter', sans-serif !important; }
`;

export const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    position: "relative",
  },
  card: {
    background: "rgba(255,255,255,0.04)",
    backdropFilter: "blur(24px)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 24,
    padding: "40px 36px",
    width: "100%",
    maxWidth: 420,
    animation: "slideUp 0.4s ease both",
    position: "relative",
    zIndex: 1,
    boxShadow: "0 25px 50px rgba(0,0,0,0.4)",
  },
  input: {
    width: "100%",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 12,
    padding: "13px 16px",
    color: "#e2e8f0",
    fontSize: 15,
    outline: "none",
    transition: "border-color 0.2s",
  },
  btnPrimary: {
    width: "100%",
    padding: "14px",
    borderRadius: 12,
    border: "none",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    color: "#fff",
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    boxShadow: "0 4px 15px rgba(99,102,241,0.35)",
    transition: "opacity 0.2s",
  },
  btnGoogle: {
    width: "100%",
    padding: "13px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.06)",
    color: "#e2e8f0",
    fontSize: 15,
    fontWeight: 500,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    transition: "background 0.2s",
  },
};

export const Label = ({ children }) => (
  <label style={{ display: "block", color: "#94a3b8", fontSize: 13, fontWeight: 500, marginBottom: 7, letterSpacing: 0.3 }}>
    {children}
  </label>
);

export const Field = ({ children }) => (
  <div style={{ marginBottom: 18 }}>{children}</div>
);

export const Divider = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
    <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.1)" }} />
    <span style={{ color: "#64748b", fontSize: 13 }}>or</span>
    <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.1)" }} />
  </div>
);
