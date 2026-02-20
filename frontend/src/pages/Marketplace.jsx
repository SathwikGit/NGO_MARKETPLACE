import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Marketplace() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMarketplace = async () => {
      try {
        const res = await API.get("/marketplace");
        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchMarketplace();
  }, []);

  const activeUsers = data.filter(
    (user) => user.items && user.items.length > 0,
  );

  return (
    <div>
      <h2 style={{ marginBottom: "30px" }}>NGO Marketplace</h2>

      {activeUsers.length === 0 ? (
        <div style={emptyState}>
          No surplus listings available at the moment.
        </div>
      ) : (
        <div style={gridStyle}>
          {activeUsers.map((user) => (
            <div key={user._id} style={cardStyle}>
              {/* Profile Header */}
              <div style={profileHeader}>
                <div
                  style={avatar}
                  onClick={() =>
                    navigate("/dashboard/profile", { state: user })
                  }
                >
                  {user.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3 style={{ margin: 0 }}>{user.name}</h3>
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: "600",
                      color: user.role === "NGO" ? "#1F5E3B" : "#555",
                    }}
                  >
                    {user.role}
                  </span>
                </div>
              </div>

              {/* Surplus Items */}
              <div style={{ marginTop: "20px" }}>
                <h4 style={{ marginBottom: "10px" }}>Available Surplus</h4>

                {user.items.map((item) => (
                  <div key={item._id} style={itemRow}>
                    <span>{item.itemName}</span>
                    <span style={{ fontWeight: "600" }}>{item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- STYLES ---------- */

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
  gap: "25px",
};

const cardStyle = {
  backgroundColor: "white",
  padding: "25px",
  borderRadius: "16px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
  transition: "transform 0.2s ease",
};

const profileHeader = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
};

const avatar = {
  width: "50px",
  height: "50px",
  borderRadius: "50%",
  backgroundColor: "#1F5E3B",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "bold",
  fontSize: "18px",
  cursor: "pointer",
};

const itemRow = {
  display: "flex",
  justifyContent: "space-between",
  padding: "8px 0",
  borderBottom: "1px solid #eee",
  fontSize: "14px",
};

const emptyState = {
  backgroundColor: "white",
  padding: "30px",
  borderRadius: "14px",
  textAlign: "center",
  boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
  color: "#666",
};

export default Marketplace;
