import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Topbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await API.get("/auth/profile");
        setUser(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchUser();
  }, []);

  if (!user) return null;

  return (
    <div style={topbarStyle}>
      <div style={{ fontWeight: "600", fontSize: "18px" }}>NGO Marketplace</div>

      <div style={profileSection}>
        <div style={avatarStyle} onClick={() => navigate("/dashboard/profile")}>
          {user.name?.charAt(0).toUpperCase()}
        </div>

        <div style={{ marginLeft: "10px" }}>
          <div style={{ fontWeight: "600" }}>{user.name}</div>
          <div style={roleStyle}>{user.role}</div>
        </div>
      </div>
    </div>
  );
}

const topbarStyle = {
  height: "70px",
  backgroundColor: "white",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0 30px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  borderBottom: "1px solid #eee",
};

const profileSection = {
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
};

const avatarStyle = {
  width: "40px",
  height: "40px",
  borderRadius: "50%",
  backgroundColor: "#1F5E3B",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "bold",
};

const roleStyle = {
  fontSize: "12px",
  color: "#666",
};

export default Topbar;
