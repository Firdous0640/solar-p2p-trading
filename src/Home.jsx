import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{
  minHeight: "100vh",
  backgroundColor: "#0f172a",
  color: "white",
  textAlign: "center",
  paddingTop: "120px",
  fontFamily: "Arial"
}}>
<div style={{
  maxWidth: "600px",
  margin: "0 auto",
  padding: "40px",
  backgroundColor: "#111827",
  borderRadius: "12px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.4)"
}}>

      <h1 style={{
  fontSize: "36px",
  fontWeight: "700",
  background: "linear-gradient(90deg, #00f5a0, #00d9f5)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  marginBottom: "10px"
}}>
  SolarChain
</h1>
      <p style={{
  fontSize: "18px",
  color: "#cbd5e1",
  marginBottom: "50px"
}}>
  Blockchain-powered Peer-to-Peer Renewable Energy Marketplace
</p>

      <div style={{ marginTop: "40px" }}>
        <Link to="/savings">
          <button style={{
            padding: "12px 25px",
            marginRight: "15px",
            background: "linear-gradient(90deg, #2563eb, #1d4ed8)",
            boxShadow: "0 4px 15px rgba(37,99,235,0.4)",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}>
            Calculate Savings
          </button>
        </Link>

        <Link to="/trade">
          <button style={{
            padding: "12px 25px",
            background: "linear-gradient(90deg, #22c55e, #16a34a)",
            boxShadow: "0 4px 15px rgba(34,197,94,0.4)", 
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}>
            Energy Trading
          </button>
        </Link>
      </div>
      </div>
    </div>
  );
}

export default Home;
