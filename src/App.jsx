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
      <Alert
        type="error"
        message="This is error alert box"
      />

      <Alert
        type="warning"
        message="This is warning alert box"
      />

      <Alert
        type="info"
        message="This is an info alert box"
      />

      <Alert
        type="success"
        message="This is a success alert box"
      />
      </div>
    </div>
  );
}

export default App;
