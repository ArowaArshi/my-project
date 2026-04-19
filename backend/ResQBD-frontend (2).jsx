import { useState, useEffect, createContext, useContext } from "react";

// ─── CONFIG ───────────────────────────────────────────────────────────────────
const API = "http://localhost:5000/api";

// ─── AUTH CONTEXT ─────────────────────────────────────────────────────────────
const AuthContext = createContext(null);
const useAuth = () => useContext(AuthContext);

// ─── API HELPERS ──────────────────────────────────────────────────────────────
const apiFetch = async (path, options = {}) => {
  const token = localStorage.getItem("resqbd_token");
  const res = await fetch(`${API}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Request failed");
  }
  return res.json();
};

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 20 }) => {
  const icons = {
    dashboard: "M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z",
    disaster: "M12 2L1 21h22L12 2zm0 3.5L19.5 19h-15L12 5.5zM11 10v4h2v-4h-2zm0 6v2h2v-2h-2z",
    alert: "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5S10.5 3.17 10.5 4v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z",
    resource: "M20 6h-2.18c.07-.44.18-.88.18-1.36C18 2.53 15.47 0 12.36 0c-1.71 0-3.24.7-4.37 1.9L12 6H20zM4 6H2v2l2 2v10h16V10l2-2V6h-4L8.82 1.46A4.347 4.347 0 0 0 6 0C3.79 0 2 1.79 2 4c0 .74.21 1.43.56 2.03L4 6z",
    report: "M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z",
    logout: "M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z",
    user: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",
    flood: "M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z",
    plus: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
    close: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
    check: "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z",
    physics: "M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 4.5c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 13c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z",
    trash: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z",
    edit: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
    stats: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z",
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d={icons[name] || icons.dashboard} />
    </svg>
  );
};

// ─── STYLES ───────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Exo+2:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0e1a;
    --panel: #0f1525;
    --panel2: #141d2e;
    --border: #1e2d45;
    --accent: #00d4ff;
    --accent2: #ff4d6d;
    --accent3: #00ff9d;
    --text: #c8d6e8;
    --text2: #6b88a8;
    --warn: #ffa500;
    --critical: #ff2d55;
    --low: #00ff9d;
    --moderate: #ffd60a;
    --high: #ff6b35;
  }

  body { background: var(--bg); color: var(--text); font-family: 'Exo 2', sans-serif; min-height: 100vh; }

  .app { display: flex; min-height: 100vh; }

  /* SIDEBAR */
  .sidebar {
    width: 240px; min-height: 100vh; background: var(--panel);
    border-right: 1px solid var(--border); display: flex; flex-direction: column;
    position: fixed; top: 0; left: 0; bottom: 0; z-index: 100;
  }
  .sidebar-logo {
    padding: 24px 20px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 12px;
  }
  .logo-icon {
    width: 40px; height: 40px; background: linear-gradient(135deg, var(--accent), var(--accent2));
    border-radius: 10px; display: flex; align-items: center; justify-content: center;
    font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 18px; color: #fff;
  }
  .logo-text { font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 20px; }
  .logo-text span { color: var(--accent); }
  .logo-sub { font-size: 10px; color: var(--text2); letter-spacing: 2px; text-transform: uppercase; }

  .sidebar-nav { flex: 1; padding: 16px 0; overflow-y: auto; }
  .nav-section { padding: 8px 20px 4px; font-size: 10px; letter-spacing: 2px; color: var(--text2); text-transform: uppercase; }
  .nav-item {
    display: flex; align-items: center; gap: 12px; padding: 11px 20px;
    cursor: pointer; transition: all .2s; color: var(--text2); font-size: 14px;
    border-left: 3px solid transparent; font-family: 'Exo 2', sans-serif;
  }
  .nav-item:hover { background: var(--panel2); color: var(--text); border-left-color: var(--border); }
  .nav-item.active { background: rgba(0,212,255,.08); color: var(--accent); border-left-color: var(--accent); }

  .sidebar-footer { padding: 16px; border-top: 1px solid var(--border); }
  .user-card {
    display: flex; align-items: center; gap: 10px; padding: 10px;
    background: var(--panel2); border-radius: 10px; margin-bottom: 10px;
  }
  .user-avatar {
    width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, var(--accent), #0070ff);
    display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; color: #fff; flex-shrink: 0;
  }
  .user-name { font-size: 13px; font-weight: 600; }
  .user-role { font-size: 11px; color: var(--accent); text-transform: capitalize; }
  .btn-logout {
    width: 100%; padding: 9px; background: rgba(255,77,109,.1); border: 1px solid rgba(255,77,109,.3);
    color: var(--accent2); border-radius: 8px; cursor: pointer; font-size: 13px;
    display: flex; align-items: center; justify-content: center; gap: 8px; transition: all .2s;
    font-family: 'Exo 2', sans-serif;
  }
  .btn-logout:hover { background: rgba(255,77,109,.2); }

  /* MAIN */
  .main { margin-left: 240px; flex: 1; min-height: 100vh; }
  .topbar {
    height: 64px; background: var(--panel); border-bottom: 1px solid var(--border);
    display: flex; align-items: center; padding: 0 28px; gap: 16px;
    position: sticky; top: 0; z-index: 50;
  }
  .topbar-title { font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 22px; flex: 1; }
  .badge {
    padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; text-transform: uppercase;
    letter-spacing: 1px;
  }
  .badge-active { background: rgba(0,212,255,.15); color: var(--accent); border: 1px solid rgba(0,212,255,.3); }
  .badge-live { background: rgba(255,45,85,.15); color: var(--critical); border: 1px solid rgba(255,45,85,.3);
    animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100% { opacity:1 } 50% { opacity:.6 } }

  .page { padding: 28px; }

  /* STAT CARDS */
  .stat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; margin-bottom: 28px; }
  .stat-card {
    background: var(--panel); border: 1px solid var(--border); border-radius: 14px;
    padding: 20px; position: relative; overflow: hidden; transition: transform .2s;
  }
  .stat-card:hover { transform: translateY(-2px); }
  .stat-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: var(--accent-color, var(--accent));
  }
  .stat-label { font-size: 11px; color: var(--text2); text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 8px; }
  .stat-value { font-family: 'Rajdhani', sans-serif; font-size: 38px; font-weight: 700; line-height: 1; }
  .stat-sub { font-size: 12px; color: var(--text2); margin-top: 6px; }
  .stat-icon { position: absolute; right: 16px; top: 50%; transform: translateY(-50%); opacity: .15; }

  /* TABLES */
  .section { background: var(--panel); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; margin-bottom: 24px; }
  .section-header { padding: 18px 24px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
  .section-title { font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 16px; }
  table { width: 100%; border-collapse: collapse; }
  th { padding: 12px 16px; text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: var(--text2); background: var(--panel2); border-bottom: 1px solid var(--border); }
  td { padding: 14px 16px; font-size: 13px; border-bottom: 1px solid rgba(30,45,69,.5); }
  tr:last-child td { border-bottom: none; }
  tr:hover td { background: rgba(255,255,255,.02); }

  /* SEVERITY BADGES */
  .sev { padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; display: inline-block; }
  .sev-low { background: rgba(0,255,157,.1); color: var(--low); border: 1px solid rgba(0,255,157,.3); }
  .sev-moderate { background: rgba(255,214,10,.1); color: var(--moderate); border: 1px solid rgba(255,214,10,.3); }
  .sev-high { background: rgba(255,107,53,.1); color: var(--high); border: 1px solid rgba(255,107,53,.3); }
  .sev-critical { background: rgba(255,45,85,.15); color: var(--critical); border: 1px solid rgba(255,45,85,.4); animation: pulse 2s infinite; }
  .sev-active { background: rgba(0,212,255,.1); color: var(--accent); border: 1px solid rgba(0,212,255,.3); }
  .sev-resolved { background: rgba(0,255,157,.1); color: var(--low); border: 1px solid rgba(0,255,157,.3); }
  .sev-monitoring { background: rgba(255,165,0,.1); color: var(--warn); border: 1px solid rgba(255,165,0,.3); }

  /* BUTTONS */
  .btn { padding: 9px 18px; border-radius: 8px; border: none; cursor: pointer; font-size: 13px;
    font-family: 'Exo 2', sans-serif; font-weight: 600; display: inline-flex; align-items: center; gap: 8px; transition: all .2s; }
  .btn-primary { background: var(--accent); color: #000; }
  .btn-primary:hover { background: #00bde6; }
  .btn-danger { background: rgba(255,77,109,.15); color: var(--accent2); border: 1px solid rgba(255,77,109,.3); }
  .btn-danger:hover { background: rgba(255,77,109,.25); }
  .btn-ghost { background: transparent; color: var(--text2); border: 1px solid var(--border); }
  .btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
  .btn-sm { padding: 5px 12px; font-size: 12px; }

  /* MODAL */
  .modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,.7); z-index: 200;
    display: flex; align-items: center; justify-content: center; backdrop-filter: blur(4px);
  }
  .modal {
    background: var(--panel); border: 1px solid var(--border); border-radius: 16px;
    width: 520px; max-width: 95vw; max-height: 90vh; overflow-y: auto;
  }
  .modal-header { padding: 20px 24px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
  .modal-title { font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 18px; }
  .modal-body { padding: 24px; }
  .modal-footer { padding: 16px 24px; border-top: 1px solid var(--border); display: flex; gap: 10px; justify-content: flex-end; }

  /* FORM */
  .form-group { margin-bottom: 16px; }
  .form-label { display: block; font-size: 12px; color: var(--text2); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 1px; }
  .form-control {
    width: 100%; padding: 10px 14px; background: var(--panel2); border: 1px solid var(--border);
    border-radius: 8px; color: var(--text); font-size: 14px; outline: none; transition: border .2s;
    font-family: 'Exo 2', sans-serif;
  }
  .form-control:focus { border-color: var(--accent); }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  select.form-control option { background: var(--panel); }

  /* ALERTS PANEL */
  .alert-item {
    padding: 14px 18px; border-radius: 10px; margin-bottom: 10px;
    border-left: 4px solid; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
  }
  .alert-warning { background: rgba(255,165,0,.08); border-color: var(--warn); }
  .alert-danger { background: rgba(255,45,85,.08); border-color: var(--critical); }
  .alert-info { background: rgba(0,212,255,.08); border-color: var(--accent); }
  .alert-evacuation { background: rgba(255,107,53,.08); border-color: var(--high); }

  /* AUTH PAGE */
  .auth-page { min-height: 100vh; display: flex; align-items: center; justify-content: center;
    background: radial-gradient(ellipse at 20% 50%, rgba(0,70,130,.3) 0%, transparent 50%),
                radial-gradient(ellipse at 80% 20%, rgba(255,45,85,.15) 0%, transparent 40%), var(--bg); }
  .auth-card { background: var(--panel); border: 1px solid var(--border); border-radius: 20px; padding: 40px; width: 420px; max-width: 95vw; }
  .auth-logo { text-align: center; margin-bottom: 32px; }
  .auth-logo-icon { width: 60px; height: 60px; background: linear-gradient(135deg, var(--accent), var(--accent2)); border-radius: 15px; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; font-family: 'Rajdhani',sans-serif; font-weight: 700; font-size: 24px; color: #fff; }
  .auth-title { font-family: 'Rajdhani',sans-serif; font-weight: 700; font-size: 28px; }
  .auth-sub { color: var(--text2); font-size: 13px; margin-top: 4px; }
  .auth-toggle { text-align: center; margin-top: 20px; font-size: 13px; color: var(--text2); }
  .auth-toggle a { color: var(--accent); cursor: pointer; text-decoration: none; }
  .error-msg { background: rgba(255,45,85,.1); border: 1px solid rgba(255,45,85,.3); color: var(--critical); padding: 10px 14px; border-radius: 8px; font-size: 13px; margin-bottom: 16px; }
  .success-msg { background: rgba(0,255,157,.1); border: 1px solid rgba(0,255,157,.3); color: var(--low); padding: 10px 14px; border-radius: 8px; font-size: 13px; margin-bottom: 16px; }

  /* CHARTS */
  .chart-bar { height: 24px; border-radius: 4px; background: linear-gradient(90deg, var(--accent), #0070ff); margin: 4px 0; transition: width .8s ease; display: flex; align-items: center; padding-left: 10px; font-size: 12px; color: #fff; font-weight: 600; min-width: 40px; }

  /* LOADING */
  .loading { display: flex; align-items: center; justify-content: center; height: 200px; color: var(--text2); }
  .spinner { width: 32px; height: 32px; border: 3px solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: spin .8s linear infinite; margin-right: 12px; }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* EMPTY */
  .empty { text-align: center; padding: 48px; color: var(--text2); }
  .empty-icon { font-size: 48px; margin-bottom: 12px; opacity: .3; }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--text2); }

  .divider { height: 1px; background: var(--border); margin: 8px 0; }

  .physics-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 12px; }
  .physics-card { background: var(--panel2); border: 1px solid var(--border); border-radius: 10px; padding: 14px; }
  .physics-val { font-family: 'Rajdhani',sans-serif; font-size: 28px; font-weight: 700; color: var(--accent); }
  .physics-unit { font-size: 11px; color: var(--text2); }
  .physics-label { font-size: 12px; margin-top: 4px; }
`;

// ─── AUTH PAGE ─────────────────────────────────────────────────────────────────
const AuthPage = ({ onLogin }) => {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "public", district: "", phone: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const DISTRICTS = ["Dhaka","Chittagong","Sylhet","Rajshahi","Khulna","Barisal","Rangpur","Mymensingh","Cox's Bazar","Comilla","Noakhali","Jessore","Bogra"];

  const submit = async () => {
    setError(""); setLoading(true);
    try {
      const path = mode === "login" ? "/auth/login" : "/auth/register";
      const body = mode === "login" ? { email: form.email, password: form.password } : form;
      const data = await apiFetch(path, { method: "POST", body: JSON.stringify(body) });
      localStorage.setItem("resqbd_token", data.token);
      localStorage.setItem("resqbd_user", JSON.stringify(data));
      onLogin(data);
    } catch (e) { setError(e.message); }
    setLoading(false);
  };

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-icon">🚨</div>
          <div className="auth-title">ResQ<span style={{ color: "var(--accent)" }}>BD</span></div>
          <div className="auth-sub">Bangladesh Disaster Response System</div>
        </div>
        {error && <div className="error-msg">⚠ {error}</div>}
        {mode === "register" && (
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-control" placeholder="Enter your name" value={form.name} onChange={e => set("name", e.target.value)} />
          </div>
        )}
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-control" type="email" placeholder="your@email.com" value={form.email} onChange={e => set("email", e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input className="form-control" type="password" placeholder="••••••••" value={form.password} onChange={e => set("password", e.target.value)} />
        </div>
        {mode === "register" && (
          <>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Role</label>
                <select className="form-control" value={form.role} onChange={e => set("role", e.target.value)}>
                  <option value="public">Public</option>
                  <option value="volunteer">Volunteer</option>
                  <option value="responder">Responder</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-control" placeholder="+880..." value={form.phone} onChange={e => set("phone", e.target.value)} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">District</label>
              <select className="form-control" value={form.district} onChange={e => set("district", e.target.value)}>
                <option value="">Select district</option>
                {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </>
        )}
        <button className="btn btn-primary" style={{ width: "100%", padding: "12px", marginTop: "8px", fontSize: "15px" }} onClick={submit} disabled={loading}>
          {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
        </button>
        <div className="auth-toggle">
          {mode === "login" ? <>Don't have an account? <a onClick={() => setMode("register")}>Register</a></> : <>Already registered? <a onClick={() => setMode("login")}>Login</a></>}
        </div>
      </div>
    </div>
  );
};

// ─── STAT CARD ─────────────────────────────────────────────────────────────────
const StatCard = ({ label, value, sub, icon, color = "var(--accent)" }) => (
  <div className="stat-card" style={{ "--accent-color": color }}>
    <div className="stat-label">{label}</div>
    <div className="stat-value" style={{ color }}>{value ?? "—"}</div>
    {sub && <div className="stat-sub">{sub}</div>}
    {icon && <div className="stat-icon"><Icon name={icon} size={56} /></div>}
  </div>
);

// ─── MODAL ─────────────────────────────────────────────────────────────────────
const Modal = ({ title, onClose, children, footer }) => (
  <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
    <div className="modal">
      <div className="modal-header">
        <div className="modal-title">{title}</div>
        <button className="btn btn-ghost btn-sm" onClick={onClose}><Icon name="close" size={16} /></button>
      </div>
      <div className="modal-body">{children}</div>
      {footer && <div className="modal-footer">{footer}</div>}
    </div>
  </div>
);

// ─── DASHBOARD ─────────────────────────────────────────────────────────────────
const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [disasters, setDisasters] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiFetch("/disasters/stats/summary"),
      apiFetch("/disasters?status=active"),
      apiFetch("/alerts"),
    ]).then(([s, d, a]) => {
      setStats(s); setDisasters(d.slice(0, 5)); setAlerts(a.slice(0, 4));
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading"><div className="spinner" />Loading dashboard...</div>;

  return (
    <div className="page">
      <div className="stat-grid">
        <StatCard label="Total Disasters" value={stats?.total} icon="disaster" color="var(--accent)" sub="All time records" />
        <StatCard label="Active Now" value={stats?.active} icon="alert" color="var(--critical)" sub="Require attention" />
        <StatCard label="Critical" value={stats?.critical} icon="flood" color="var(--high)" sub="Critical severity" />
        <StatCard label="People Affected" value={stats?.totalAffected?.toLocaleString()} icon="user" color="var(--warn)" sub="Total across events" />
      </div>

      {stats?.byType?.length > 0 && (
        <div className="section" style={{ marginBottom: 24 }}>
          <div className="section-header">
            <div className="section-title">📊 Disasters by Type</div>
          </div>
          <div style={{ padding: "20px 24px" }}>
            {stats.byType.map(t => (
              <div key={t._id} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 13 }}>
                  <span style={{ textTransform: "capitalize" }}>{t._id}</span>
                  <span style={{ color: "var(--text2)" }}>{t.count}</span>
                </div>
                <div className="chart-bar" style={{ width: `${Math.min(100, (t.count / (stats.total || 1)) * 100)}%` }}>{t.count}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div className="section">
          <div className="section-header">
            <div className="section-title">🔴 Active Disasters</div>
            <span className="badge badge-live">LIVE</span>
          </div>
          {disasters.length === 0 ? <div className="empty"><div className="empty-icon">✅</div>No active disasters</div> : (
            <table>
              <thead><tr><th>Event</th><th>District</th><th>Severity</th></tr></thead>
              <tbody>
                {disasters.map(d => (
                  <tr key={d._id}>
                    <td>{d.title}</td>
                    <td style={{ color: "var(--text2)" }}>{d.location?.district}</td>
                    <td><span className={`sev sev-${d.severity}`}>{d.severity}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="section">
          <div className="section-header">
            <div className="section-title">🔔 Active Alerts</div>
          </div>
          <div style={{ padding: "16px" }}>
            {alerts.length === 0 ? <div className="empty"><div className="empty-icon">🔕</div>No active alerts</div> : (
              alerts.map(a => (
                <div key={a._id} className={`alert-item alert-${a.type}`}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{a.title}</div>
                    <div style={{ fontSize: 12, color: "var(--text2)" }}>{a.message?.slice(0, 80)}...</div>
                    {a.targetDistricts?.length > 0 && <div style={{ fontSize: 11, marginTop: 4, color: "var(--text2)" }}>📍 {a.targetDistricts.join(", ")}</div>}
                  </div>
                  <span className={`sev sev-${a.type === "danger" ? "critical" : a.type === "warning" ? "high" : "active"}`} style={{ flexShrink: 0 }}>{a.type}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── DISASTERS PAGE ────────────────────────────────────────────────────────────
const DisastersPage = () => {
  const { user } = useAuth();
  const [disasters, setDisasters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState({ type: "", severity: "", status: "" });
  const [form, setForm] = useState({ type: "flood", title: "", description: "", severity: "moderate", status: "active", "location.district": "", "location.division": "", affectedPeople: "", casualties: "" });

  const DISTRICTS = ["Dhaka","Chittagong","Sylhet","Rajshahi","Khulna","Barisal","Rangpur","Mymensingh","Cox's Bazar","Comilla","Noakhali","Jessore","Bogra"];

  const load = async () => {
    setLoading(true);
    const q = new URLSearchParams(Object.entries(filter).filter(([, v]) => v)).toString();
    const data = await apiFetch(`/disasters?${q}`).catch(() => []);
    setDisasters(data); setLoading(false);
  };

  useEffect(() => { load(); }, [filter]);

  const save = async () => {
    const body = { ...form, location: { district: form["location.district"], division: form["location.division"] }, affectedPeople: +form.affectedPeople || 0, casualties: +form.casualties || 0 };
    await apiFetch("/disasters", { method: "POST", body: JSON.stringify(body) });
    setShowModal(false); load();
  };

  const del = async (id) => { if (confirm("Delete this disaster?")) { await apiFetch(`/disasters/${id}`, { method: "DELETE" }); load(); } };

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="page">
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        {["type", "severity", "status"].map(k => (
          <select key={k} className="form-control" style={{ width: "auto", minWidth: 140 }} value={filter[k]} onChange={e => setFilter(f => ({ ...f, [k]: e.target.value }))}>
            <option value="">All {k}s</option>
            {k === "type" && ["flood","cyclone","earthquake","landslide","drought","other"].map(v => <option key={v} value={v}>{v}</option>)}
            {k === "severity" && ["low","moderate","high","critical"].map(v => <option key={v} value={v}>{v}</option>)}
            {k === "status" && ["active","monitoring","resolved"].map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        ))}
        <button className="btn btn-primary" style={{ marginLeft: "auto" }} onClick={() => setShowModal(true)}><Icon name="plus" size={16} /> Report Disaster</button>
      </div>

      <div className="section">
        <div className="section-header">
          <div className="section-title">🌊 All Disaster Events</div>
          <span className="badge badge-active">{disasters.length} records</span>
        </div>
        {loading ? <div className="loading"><div className="spinner" />Loading...</div> : disasters.length === 0 ? <div className="empty"><div className="empty-icon">🌤</div>No disasters found</div> : (
          <table>
            <thead><tr><th>Title</th><th>Type</th><th>District</th><th>Severity</th><th>Status</th><th>Affected</th><th>Reported By</th><th>Actions</th></tr></thead>
            <tbody>
              {disasters.map(d => (
                <tr key={d._id}>
                  <td style={{ fontWeight: 600 }}>{d.title}</td>
                  <td style={{ textTransform: "capitalize" }}>{d.type}</td>
                  <td>{d.location?.district}</td>
                  <td><span className={`sev sev-${d.severity}`}>{d.severity}</span></td>
                  <td><span className={`sev sev-${d.status}`}>{d.status}</span></td>
                  <td>{d.affectedPeople?.toLocaleString()}</td>
                  <td style={{ color: "var(--text2)", fontSize: 12 }}>{d.reportedBy?.name || "—"}</td>
                  <td>
                    {(user?.role === "admin" || user?.role === "responder") && (
                      <button className="btn btn-danger btn-sm" onClick={() => del(d._id)}><Icon name="trash" size={14} /></button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <Modal title="🌊 Report New Disaster" onClose={() => setShowModal(false)}
          footer={<><button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary" onClick={save}>Submit Report</button></>}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Disaster Type</label>
              <select className="form-control" value={form.type} onChange={e => set("type", e.target.value)}>
                {["flood","cyclone","earthquake","landslide","drought","other"].map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Severity</label>
              <select className="form-control" value={form.severity} onChange={e => set("severity", e.target.value)}>
                {["low","moderate","high","critical"].map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Title</label>
            <input className="form-control" placeholder="Brief title of the event" value={form.title} onChange={e => set("title", e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-control" rows={3} placeholder="Describe the disaster situation..." value={form.description} onChange={e => set("description", e.target.value)} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">District</label>
              <select className="form-control" value={form["location.district"]} onChange={e => set("location.district", e.target.value)}>
                <option value="">Select district</option>
                {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-control" value={form.status} onChange={e => set("status", e.target.value)}>
                {["active","monitoring","resolved"].map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Affected People</label>
              <input className="form-control" type="number" placeholder="0" value={form.affectedPeople} onChange={e => set("affectedPeople", e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Casualties</label>
              <input className="form-control" type="number" placeholder="0" value={form.casualties} onChange={e => set("casualties", e.target.value)} />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── ALERTS PAGE ──────────────────────────────────────────────────────────────
const AlertsPage = () => {
  const { user } = useAuth();
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: "", message: "", type: "warning", targetDistricts: "", expiresAt: "" });

  const DISTRICTS = ["Dhaka","Chittagong","Sylhet","Rajshahi","Khulna","Barisal","Rangpur","Mymensingh","Cox's Bazar","Comilla","Noakhali","Jessore","Bogra"];

  const load = async () => {
    setLoading(true);
    const data = await apiFetch("/alerts").catch(() => []);
    setAlerts(data); setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    const body = { ...form, targetDistricts: form.targetDistricts.split(",").map(s => s.trim()).filter(Boolean) };
    await apiFetch("/alerts", { method: "POST", body: JSON.stringify(body) });
    setShowModal(false); load();
  };

  const deactivate = async (id) => { await apiFetch(`/alerts/${id}`, { method: "PUT", body: JSON.stringify({ isActive: false }) }); load(); };

  const alertColor = { warning: "var(--warn)", danger: "var(--critical)", info: "var(--accent)", evacuation: "var(--high)" };

  return (
    <div className="page">
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20 }}>
        {(user?.role === "admin" || user?.role === "responder") && (
          <button className="btn btn-primary" onClick={() => setShowModal(true)}><Icon name="plus" size={16} /> Issue Alert</button>
        )}
      </div>

      <div className="section">
        <div className="section-header">
          <div className="section-title">🔔 Active Alerts</div>
          <span className="badge badge-live">LIVE</span>
        </div>
        <div style={{ padding: 20 }}>
          {loading ? <div className="loading"><div className="spinner" />Loading...</div> : alerts.length === 0 ? <div className="empty"><div className="empty-icon">🔕</div>No active alerts</div> : (
            alerts.map(a => (
              <div key={a._id} className={`alert-item alert-${a.type}`} style={{ marginBottom: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                    <span style={{ fontWeight: 700, fontSize: 15 }}>{a.title}</span>
                    <span className={`sev sev-${a.type === "danger" ? "critical" : a.type === "warning" ? "high" : "active"}`}>{a.type}</span>
                  </div>
                  <p style={{ fontSize: 13, color: "var(--text2)", marginBottom: 8 }}>{a.message}</p>
                  {a.targetDistricts?.length > 0 && (
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {a.targetDistricts.map(d => (
                        <span key={d} style={{ background: "rgba(255,255,255,.06)", border: "1px solid var(--border)", padding: "2px 8px", borderRadius: 4, fontSize: 11 }}>📍 {d}</span>
                      ))}
                    </div>
                  )}
                  <div style={{ fontSize: 11, color: "var(--text2)", marginTop: 8 }}>Issued by: {a.issuedBy?.name || "System"} · {new Date(a.createdAt).toLocaleString()}</div>
                </div>
                {(user?.role === "admin") && (
                  <button className="btn btn-ghost btn-sm" onClick={() => deactivate(a._id)}>Deactivate</button>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {showModal && (
        <Modal title="🔔 Issue New Alert" onClose={() => setShowModal(false)}
          footer={<><button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary" onClick={save}>Issue Alert</button></>}>
          <div className="form-group">
            <label className="form-label">Alert Title</label>
            <input className="form-control" placeholder="e.g., Flash Flood Warning" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Alert Type</label>
            <select className="form-control" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
              {["warning","danger","info","evacuation"].map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea className="form-control" rows={3} placeholder="Alert message for the public..." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Target Districts (comma-separated)</label>
            <input className="form-control" placeholder="e.g., Dhaka, Sylhet, Comilla" value={form.targetDistricts} onChange={e => setForm(f => ({ ...f, targetDistricts: e.target.value }))} />
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── RESOURCES PAGE ───────────────────────────────────────────────────────────
const ResourcesPage = () => {
  const { user } = useAuth();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState({ type: "", status: "" });
  const [form, setForm] = useState({ name: "", type: "food", quantity: "", unit: "unit", "location.district": "", status: "available" });

  const DISTRICTS = ["Dhaka","Chittagong","Sylhet","Rajshahi","Khulna","Barisal","Rangpur","Mymensingh","Cox's Bazar","Comilla","Noakhali","Jessore","Bogra"];

  const load = async () => {
    setLoading(true);
    const q = new URLSearchParams(Object.entries(filter).filter(([, v]) => v)).toString();
    const data = await apiFetch(`/resources?${q}`).catch(() => []);
    setResources(data); setLoading(false);
  };

  useEffect(() => { load(); }, [filter]);

  const save = async () => {
    const body = { ...form, quantity: +form.quantity, location: { district: form["location.district"] } };
    await apiFetch("/resources", { method: "POST", body: JSON.stringify(body) });
    setShowModal(false); load();
  };

  const del = async (id) => { if (confirm("Remove this resource?")) { await apiFetch(`/resources/${id}`, { method: "DELETE" }); load(); } };

  const typeIcon = { food: "🍚", water: "💧", medicine: "💊", shelter: "🏠", rescue_team: "🚑", vehicle: "🚒", equipment: "🔧" };

  return (
    <div className="page">
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        {["type", "status"].map(k => (
          <select key={k} className="form-control" style={{ width: "auto", minWidth: 140 }} value={filter[k]} onChange={e => setFilter(f => ({ ...f, [k]: e.target.value }))}>
            <option value="">All {k}s</option>
            {k === "type" && ["food","water","medicine","shelter","rescue_team","vehicle","equipment"].map(v => <option key={v} value={v}>{v}</option>)}
            {k === "status" && ["available","deployed","exhausted"].map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        ))}
        {(user?.role === "admin" || user?.role === "responder") && (
          <button className="btn btn-primary" style={{ marginLeft: "auto" }} onClick={() => setShowModal(true)}><Icon name="plus" size={16} /> Add Resource</button>
        )}
      </div>

      <div className="section">
        <div className="section-header">
          <div className="section-title">📦 Relief Resources</div>
          <span className="badge badge-active">{resources.length} items</span>
        </div>
        {loading ? <div className="loading"><div className="spinner" />Loading...</div> : resources.length === 0 ? <div className="empty"><div className="empty-icon">📭</div>No resources found</div> : (
          <table>
            <thead><tr><th>Resource</th><th>Type</th><th>Quantity</th><th>District</th><th>Status</th><th>Managed By</th><th>Actions</th></tr></thead>
            <tbody>
              {resources.map(r => (
                <tr key={r._id}>
                  <td style={{ fontWeight: 600 }}>{typeIcon[r.type] || "📦"} {r.name}</td>
                  <td style={{ textTransform: "capitalize" }}>{r.type?.replace("_", " ")}</td>
                  <td>{r.quantity?.toLocaleString()} {r.unit}</td>
                  <td>{r.location?.district}</td>
                  <td><span className={`sev ${r.status === "available" ? "sev-active" : r.status === "exhausted" ? "sev-critical" : "sev-moderate"}`}>{r.status}</span></td>
                  <td style={{ color: "var(--text2)", fontSize: 12 }}>{r.managedBy?.name || "—"}</td>
                  <td>
                    {(user?.role === "admin") && (
                      <button className="btn btn-danger btn-sm" onClick={() => del(r._id)}><Icon name="trash" size={14} /></button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <Modal title="📦 Add New Resource" onClose={() => setShowModal(false)}
          footer={<><button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary" onClick={save}>Add Resource</button></>}>
          <div className="form-group">
            <label className="form-label">Resource Name</label>
            <input className="form-control" placeholder="e.g., Emergency Food Pack" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-control" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                {["food","water","medicine","shelter","rescue_team","vehicle","equipment"].map(v => <option key={v} value={v}>{v.replace("_"," ")}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-control" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                {["available","deployed","exhausted"].map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Quantity</label>
              <input className="form-control" type="number" placeholder="0" value={form.quantity} onChange={e => setForm(f => ({ ...f, quantity: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Unit</label>
              <input className="form-control" placeholder="kg / liters / units" value={form.unit} onChange={e => setForm(f => ({ ...f, unit: e.target.value }))} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">District</label>
            <select className="form-control" value={form["location.district"]} onChange={e => setForm(f => ({ ...f, "location.district": e.target.value }))}>
              <option value="">Select district</option>
              {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── REPORTS PAGE ─────────────────────────────────────────────────────────────
const ReportsPage = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", location: "", type: "incident" });

  const load = async () => {
    setLoading(true);
    const data = await apiFetch("/reports").catch(() => []);
    setReports(data); setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    await apiFetch("/reports", { method: "POST", body: JSON.stringify(form) });
    setShowModal(false); load();
  };

  return (
    <div className="page">
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20 }}>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Icon name="plus" size={16} /> Submit Report</button>
      </div>

      <div className="section">
        <div className="section-header">
          <div className="section-title">📋 Field Reports</div>
          <span className="badge badge-active">{reports.length} reports</span>
        </div>
        {loading ? <div className="loading"><div className="spinner" />Loading...</div> : reports.length === 0 ? <div className="empty"><div className="empty-icon">📝</div>No reports yet</div> : (
          <table>
            <thead><tr><th>Title</th><th>Type</th><th>Location</th><th>Reported By</th><th>Date</th></tr></thead>
            <tbody>
              {reports.map(r => (
                <tr key={r._id}>
                  <td style={{ fontWeight: 600 }}>{r.title}</td>
                  <td><span className="sev sev-active" style={{ textTransform: "capitalize" }}>{r.type}</span></td>
                  <td style={{ color: "var(--text2)" }}>{r.location || "—"}</td>
                  <td style={{ color: "var(--text2)", fontSize: 12 }}>{r.reportedBy?.name || "Anonymous"}</td>
                  <td style={{ color: "var(--text2)", fontSize: 12 }}>{new Date(r.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <Modal title="📋 Submit Field Report" onClose={() => setShowModal(false)}
          footer={<><button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary" onClick={save}>Submit</button></>}>
          <div className="form-group">
            <label className="form-label">Report Title</label>
            <input className="form-control" placeholder="Brief title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-control" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                {["incident","damage","casualty","resource_need","other"].map(v => <option key={v} value={v}>{v.replace("_"," ")}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input className="form-control" placeholder="Area / address" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-control" rows={4} placeholder="Detailed description of what you observed..." value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── PHYSICS PAGE ─────────────────────────────────────────────────────────────
const PhysicsPage = () => {
  const [disasters, setDisasters] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch("/disasters").then(d => { setDisasters(d); if (d.length) setSelected(d[0]); }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const physicsFields = {
    flood: [{ key: "waterLevel", label: "Water Level", unit: "meters" }, { key: "flowRate", label: "Flow Rate", unit: "m³/s" }, { key: "pressure", label: "Water Pressure", unit: "Pascal" }],
    cyclone: [{ key: "windSpeed", label: "Wind Speed", unit: "km/h" }, { key: "airPressure", label: "Air Pressure", unit: "hPa" }],
    earthquake: [{ key: "magnitude", label: "Magnitude", unit: "Richter" }, { key: "depth", label: "Depth", unit: "km" }, { key: "peakGroundAcceleration", label: "Peak Accel.", unit: "g" }],
  };

  const fields = selected ? (physicsFields[selected.type] || []) : [];
  const hasPhysics = fields.some(f => selected?.physicsData?.[f.key] != null);

  return (
    <div className="page">
      <div className="section" style={{ marginBottom: 24 }}>
        <div className="section-header"><div className="section-title">⚡ Physics Data — Select Disaster Event</div></div>
        <div style={{ padding: "16px 24px" }}>
          {loading ? <div className="loading"><div className="spinner" />Loading...</div> : (
            <select className="form-control" style={{ maxWidth: 400 }} value={selected?._id || ""} onChange={e => setSelected(disasters.find(d => d._id === e.target.value))}>
              {disasters.map(d => <option key={d._id} value={d._id}>{d.title} — {d.location?.district} ({d.type})</option>)}
            </select>
          )}
        </div>
      </div>

      {selected && (
        <div className="section">
          <div className="section-header">
            <div className="section-title">🔬 {selected.title} — Physics Measurements</div>
            <span className={`sev sev-${selected.severity}`}>{selected.severity}</span>
          </div>
          <div style={{ padding: 24 }}>
            {!hasPhysics ? (
              <div className="empty"><div className="empty-icon">📡</div>No physics data available for this event.<br /><span style={{ fontSize: 13 }}>Physics data is recorded when the disaster is reported with sensor readings.</span></div>
            ) : (
              <div className="physics-grid">
                {fields.map(f => selected?.physicsData?.[f.key] != null && (
                  <div className="physics-card" key={f.key}>
                    <div className="physics-val">{selected.physicsData[f.key]}</div>
                    <div className="physics-unit">{f.unit}</div>
                    <div className="physics-label">{f.label}</div>
                  </div>
                ))}
              </div>
            )}
            <div style={{ marginTop: 24 }}>
              <div className="stat-grid">
                <StatCard label="Affected People" value={selected.affectedPeople?.toLocaleString()} color="var(--warn)" />
                <StatCard label="Casualties" value={selected.casualties} color="var(--critical)" />
                <StatCard label="Injured" value={selected.injured} color="var(--high)" />
                <StatCard label="District" value={selected.location?.district} color="var(--accent)" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard" },
  { id: "disasters", label: "Disasters", icon: "disaster" },
  { id: "alerts", label: "Alerts", icon: "alert" },
  { id: "resources", label: "Resources", icon: "resource" },
  { id: "reports", label: "Reports", icon: "report" },
  { id: "physics", label: "Physics Data", icon: "physics" },
];

const PAGE_TITLES = { dashboard: "Overview Dashboard", disasters: "Disaster Events", alerts: "Alert System", resources: "Resource Management", reports: "Field Reports", physics: "Physics Analytics" };

export default function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("resqbd_user")); } catch { return null; }
  });
  const [page, setPage] = useState("dashboard");

  const logout = () => { localStorage.removeItem("resqbd_token"); localStorage.removeItem("resqbd_user"); setUser(null); };

  if (!user) return (
    <>
      <style>{styles}</style>
      <AuthPage onLogin={setUser} />
    </>
  );

  const pages = { dashboard: <Dashboard />, disasters: <DisastersPage />, alerts: <AlertsPage />, resources: <ResourcesPage />, reports: <ReportsPage />, physics: <PhysicsPage /> };

  return (
    <AuthContext.Provider value={{ user }}>
      <style>{styles}</style>
      <div className="app">
        <div className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-icon">🚨</div>
            <div>
              <div className="logo-text">Res<span>Q</span>BD</div>
              <div className="logo-sub">Disaster System</div>
            </div>
          </div>
          <nav className="sidebar-nav">
            <div className="nav-section">Navigation</div>
            {NAV.map(n => (
              <div key={n.id} className={`nav-item ${page === n.id ? "active" : ""}`} onClick={() => setPage(n.id)}>
                <Icon name={n.icon} size={18} />
                {n.label}
              </div>
            ))}
          </nav>
          <div className="sidebar-footer">
            <div className="user-card">
              <div className="user-avatar">{user.name?.charAt(0).toUpperCase()}</div>
              <div>
                <div className="user-name">{user.name}</div>
                <div className="user-role">● {user.role}</div>
              </div>
            </div>
            <button className="btn-logout" onClick={logout}><Icon name="logout" size={16} /> Sign Out</button>
          </div>
        </div>
        <div className="main">
          <div className="topbar">
            <div className="topbar-title">{PAGE_TITLES[page]}</div>
            <span className="badge badge-active">🌐 LIVE</span>
            <span style={{ fontSize: 12, color: "var(--text2)" }}>{user.district || "Bangladesh"}</span>
          </div>
          {pages[page]}
        </div>
      </div>
    </AuthContext.Provider>
  );
}
