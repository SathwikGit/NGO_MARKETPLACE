import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function UserDetails() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await API.get("/auth/me");
        setUser(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchUser();
  }, []);

  if (!user) return null;

  return (
    <div
      style={{
        backgroundColor: "#f4f4f4",
        padding: "15px",
        marginBottom: "20px",
        borderRadius: "8px",
      }}
    >
      <strong>Name:</strong>{" "}
      <span
        style={{ cursor: "pointer", color: "blue" }}
        onClick={() => navigate("/profile")}
      >
        {user.name}
      </span>
      <br />
      <strong>Role:</strong> {user.role}
    </div>
  );
}

export default UserDetails;
