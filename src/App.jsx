import "./App.css";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
      </div>
      <hr />
      <div className="alert-components-section">
        <Alert bgColor="#ffd6d6" icon="⊘" message="This is error alert box" />
        <Alert bgColor="#fde8d0" icon="△" message="This is a warning alert box" />
        <Alert bgColor="#fdf6d0" icon="ℹ" message="This is an info alert box" />
        <Alert bgColor="#d4f5d4" icon="✓" message="This is a success alert box" />
      </div>
    </div>
  );
}

export default App;
