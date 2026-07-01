export default function Card({ children }) {
  return <div style={styles.card}>{children}</div>;
}

const styles = {
  card: {
    background: "white",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
  },
};