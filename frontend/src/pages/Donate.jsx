import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Donate() {
  const [ngos, setNgos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNgos = async () => {
      try {
        const res = await API.get("/marketplace");
        const onlyNgos = res.data.filter((u) => u.role === "NGO");
        setNgos(onlyNgos);
      } catch (err) {
        console.log(err);
      }
    };

    fetchNgos();
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: "30px" }}>Support an NGO</h2>

      <div style={gridStyle}>
        {ngos.map((ngo) => (
          <div key={ngo._id} style={cardStyle}>
            <div style={headerStyle}>
              <div style={avatar}>{ngo.name.charAt(0).toUpperCase()}</div>
              <div>
                <h3 style={{ margin: 0 }}>{ngo.name}</h3>
                <p style={{ fontSize: "13px", color: "#666" }}>
                  {ngo.organizationType}
                </p>
              </div>
            </div>

            <p style={{ marginTop: "15px", fontSize: "14px" }}>
              {ngo.missionStatement || "No mission provided."}
            </p>

            <button
              style={primaryButton}
              onClick={() => navigate(`/dashboard/donate/${ngo._id}`)}
            >
              Donate Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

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
};

const headerStyle = {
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
};

const primaryButton = {
  marginTop: "20px",
  width: "100%",
  padding: "10px",
  backgroundColor: "#1F5E3B",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default Donate;
