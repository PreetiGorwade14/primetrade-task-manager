export default function Button({ children, ...props }) {
  return <button style={styles.btn} {...props}>{children}</button>;
}

const styles = {
  btn: {
    padding: "8px 14px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};