function Alert({ message, bgColor, icon }) {
  return (
    <div
      style={{
        backgroundColor: bgColor,
        borderRadius: "12px",
        padding: "16px 20px",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        marginBottom: "12px",
        textAlign: "left",
      }}
    >
      <span style={{ fontSize: "18px" }}>{icon}</span>
      <strong>{message}</strong>
    </div>
  );
}

export default Alert;
