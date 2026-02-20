import { useParams } from "react-router-dom";
import { useState } from "react";
import API from "../services/api";

function DonateDetails() {
  const { id } = useParams();
  const [amount, setAmount] = useState("");

  const handleDonate = async () => {
    try {
      await API.post("/donations", {
        ngoId: id,
        amount,
      });

      alert("Donation successful!");
      setAmount("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ maxWidth: "500px" }}>
      <h2>Complete Your Donation</h2>

      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={inputStyle}
      />

      <button style={primaryButton} onClick={handleDonate}>
        Pay Now
      </button>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "20px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const primaryButton = {
  width: "100%",
  padding: "12px",
  backgroundColor: "#1F5E3B",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default DonateDetails;
