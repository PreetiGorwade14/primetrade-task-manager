import Navbar from "../components/Navbar";

export default function AppLayout({ children }) {
  return (
    <div style={styles.wrapper}>
      <Navbar />
      <div style={styles.content}>{children}</div>
    </div>
  );
}

const styles = {
  wrapper: {
    background: "#f4f6f9",
    minHeight: "100vh",
  },
  content: {
    padding: "20px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
};