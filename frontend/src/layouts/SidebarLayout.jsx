import { Link, useNavigate } from "react-router-dom";

export default function SidebarLayout({ children }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      {/* SIDEBAR */}
      <div style={{
        width: "220px",
        background: "#111",
        color: "white",
        padding: "20px"
      }}>
        <h2 style={{ marginBottom: "20px" }}>PrimeTrade</h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Link style={{ color: "white" }} to="/dashboard">Dashboard</Link>
        </nav>

        <button
          onClick={logout}
          style={{
            marginTop: "20px",
            padding: "8px",
            background: "red",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, padding: "20px", background: "#f4f6f9" }}>
        {children}
      </div>
    </div>
  );
}