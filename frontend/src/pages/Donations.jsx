import { useEffect, useState } from "react";
import API from "../services/api";

function Donations() {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const res = await API.get("/donations/my");
        setDonations(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchDonations();
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: "30px" }}>My Donations</h2>

      {donations.length === 0 ? (
        <div style={emptyState}>You haven't made any donations yet.</div>
      ) : (
        <div style={cardContainer}>
          {donations.map((donation) => (
            <div key={donation._id} style={cardStyle}>
              <h3>{donation.ngoId.name}</h3>
              <p style={{ fontSize: "14px", color: "#666" }}>
                {donation.ngoId.organizationType}
              </p>

              <div style={amountStyle}>₹ {donation.amount}</div>

              <div style={dateStyle}>
                {new Date(donation.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const cardContainer = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
  gap: "20px",
};

const cardStyle = {
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "14px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
};

const amountStyle = {
  marginTop: "15px",
  fontSize: "18px",
  fontWeight: "600",
  color: "#1F5E3B",
};

const dateStyle = {
  marginTop: "10px",
  fontSize: "12px",
  color: "#888",
};

const emptyState = {
  backgroundColor: "white",
  padding: "25px",
  borderRadius: "14px",
  textAlign: "center",
  boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
  color: "#666",
};

export default Donations;
