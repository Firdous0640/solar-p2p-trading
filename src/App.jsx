import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Savings from "./Savings";
import Trade from "./Trade";

function App() {
  return (
  <div
    style={{
      minHeight: "100vh",
      backgroundColor: "#f4f6f9",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial, sans-serif"
    }}
  >
    <div
      style={{
        backgroundColor: "white",
        padding: "40px",
        borderRadius: "10px",
        width: "420px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
      }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/savings" element={<Savings />} />
        <Route path="/trade" element={<Trade />} />
      </Routes>
    </div>
  </div>
);

}

export default App;
