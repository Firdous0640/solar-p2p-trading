import { useState } from "react";


function App() {
  const [bill, setBill] = useState("");
  const [result, setResult] = useState("");

const [role, setRole] = useState("");
const [units, setUnits] = useState("");
const [transaction, setTransaction] = useState(null);

  const calculate = () => {
  if (bill === "" || bill <= 0) {
    setResult("Please enter a valid monthly electricity bill.");
    return;
  }

  const yearlyBill = bill * 12;
  const savings = yearlyBill * 0.4;

  setResult("Estimated yearly solar savings: ₹" + savings);
};
const executeTrade = () => {
  if (!role || !units || units <= 0) {
    alert("Please select role and enter valid energy units.");
    return;
  }

  const transactionId = "TXN" + Math.floor(Math.random() * 1000000);
  const timestamp = new Date().toLocaleString();

  setTransaction({
    id: transactionId,
    role: role,
    units: units,
    time: timestamp,
    status: "Confirmed on Simulated Blockchain",
  });
};


  return (
  <div
    style={{
      minHeight: "100vh",
      background: "#eef2f7",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Segoe UI, sans-serif",
    }}
  >
    <div
      style={{
        background: "#ffffff",
        padding: "40px",
        width: "450px",
        borderRadius: "8px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
      }}
    >
      <h1 style={{ marginBottom: "10px", color: "#1b3a57" }}>
        Solar Savings Estimator
      </h1>

      <p style={{ marginBottom: "25px", color: "#555" }}>
        SDG 7 – Affordable and Clean Energy
      </p>
<label style={{ fontSize: "14px", fontWeight: "500" }}>
  Select Role
</label>

<select
  value={role}
  onChange={(e) => setRole(e.target.value)}
  style={{
    width: "100%",
    padding: "10px",
    marginTop: "8px",
    marginBottom: "20px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  }}
>
  <option value="">Choose role</option>
  <option value="prosumer">Prosumer (Energy Seller)</option>
  <option value="consumer">Consumer (Energy Buyer)</option>
</select>
{role && (
  <>
    <label style={{ fontSize: "14px", fontWeight: "500" }}>
      {role === "prosumer"
        ? "Enter Surplus Energy Units (kWh)"
        : "Enter Required Energy Units (kWh)"}
    </label>

    <input
      type="number"
      value={units}
      onChange={(e) => setUnits(e.target.value)}
      placeholder="Enter energy units"
      style={{
        width: "100%",
        padding: "10px",
        marginTop: "8px",
        marginBottom: "20px",
        borderRadius: "5px",
        border: "1px solid #ccc",
      }}
    />
  </>
)}
{role && (
  <button
    onClick={executeTrade}
    style={{
      width: "100%",
      padding: "10px",
      backgroundColor: "#2e7d32",
      color: "white",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      marginBottom: "20px",
    }}
  >
    Execute Energy Trade
  </button>
)}
{transaction && (
  <div
    style={{
      marginTop: "20px",
      padding: "15px",
      backgroundColor: "#f4f6f9",
      borderRadius: "5px",
      fontSize: "14px",
    }}
  >
    <strong>Transaction Confirmed</strong>
    <p>Transaction ID: {transaction.id}</p>
    <p>Role: {transaction.role}</p>
    <p>Energy Units: {transaction.units} kWh</p>
    <p>Timestamp: {transaction.time}</p>
    <p>Status: {transaction.status}</p>
  </div>
)}

      <label style={{ fontSize: "14px", fontWeight: "500" }}>
        Monthly Electricity Bill (₹)
      </label>

      <input
        type="number"
        value={bill}
        onChange={(e) => setBill(e.target.value)}
        placeholder="Enter amount"
        style={{
          width: "100%",
          padding: "10px",
          marginTop: "8px",
          marginBottom: "20px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />

      <button
        onClick={calculate}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#1b3a57",
          color: "#ffffff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "500",
        }}
      >
        Calculate Estimated Savings
      </button>

      {result && (
        <div
          style={{
            marginTop: "25px",
            padding: "15px",
            backgroundColor: "#f4f6f9",
            borderRadius: "5px",
            fontWeight: "500",
          }}
        >
          {result}
        </div>
      )}
    </div>
  </div>
);

}

export default App;
