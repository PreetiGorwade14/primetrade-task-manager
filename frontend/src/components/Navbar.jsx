import { getUser } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const user = getUser();
  const navigate = useNavigate();

  return (
    <div style={styles.nav}>
      <h2 style={{ cursor: "pointer" }} onClick={() => navigate("/dashboard")}>
        PrimeTask
      </h2>

      <div style={styles.right}>
        <span style={styles.role}>{user?.role}</span>

        {user?.role === "admin" && (
          <button onClick={() => navigate("/admin")}>Admin Panel</button>
        )}

        <button onClick={() => {
          localStorage.removeItem("token");
          navigate("/login");
        }}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 25px",
    background: "#111",
    color: "white",
  },
  right: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },
  role: {
    background: "#2563eb",
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "12px",
  },
};