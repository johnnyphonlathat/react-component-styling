// Start coding here
function Alert({ type, message }) {

    const alertStyles = {
      error: {
        backgroundColor: "#F8CACA",
        color: "#8B4545",
        icon: "⊗",
      },
  
      warning: {
        backgroundColor: "#F8DDCE",
        color: "#93603E",
        icon: "⚠",
      },
  
      info: {
        backgroundColor: "#F8EDC9",
        color: "#927B3E",
        icon: "ⓘ",
      },
  
      success: {
        backgroundColor: "#CFF2D0",
        color: "#46834A",
        icon: "✓",
      },
    };
  
    const style = alertStyles[type];
  
    return (
      <div
        style={{
          backgroundColor: style.backgroundColor,
          color: style.color,
          padding: "12px",
          borderRadius: "8px",
          marginBottom: "8px",
        }}
      >
        {style.icon} {message}
      </div>
    );
  };
  
  export default Alert;
  
