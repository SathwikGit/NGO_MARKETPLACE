import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
    age: "",
    profession: "",
    location: "",
    organizationType: "",
    missionStatement: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const res = await API.post("/auth/register", form);
      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* LEFT PANEL */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#1F5E3B",
          color: "white",
          padding: "80px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <h1>Join The Ecosystem</h1>
        <p style={{ marginTop: "20px", fontSize: "18px" }}>
          NGOs list surplus resources. Others request them. Donors fund impact.
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#F7F9F5",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "450px",
            backgroundColor: "white",
            padding: "40px",
            borderRadius: "12px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ marginBottom: "25px", color: "#1F5E3B" }}>
            Create Account
          </h2>

          <input
            placeholder="Name"
            style={inputStyle}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            placeholder="Email"
            style={inputStyle}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            style={inputStyle}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <select
            style={inputStyle}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="USER">User / Donor</option>
            <option value="NGO">NGO</option>
          </select>

          <input
            placeholder="Location"
            style={inputStyle}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />

          {form.role === "USER" && (
            <>
              <input
                placeholder="Age"
                style={inputStyle}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
              />
              <input
                placeholder="Profession"
                style={inputStyle}
                onChange={(e) =>
                  setForm({ ...form, profession: e.target.value })
                }
              />
            </>
          )}

          {form.role === "NGO" && (
            <>
              <input
                placeholder="Organization Type"
                style={inputStyle}
                onChange={(e) =>
                  setForm({ ...form, organizationType: e.target.value })
                }
              />
              <input
                placeholder="Mission Statement"
                style={inputStyle}
                onChange={(e) =>
                  setForm({ ...form, missionStatement: e.target.value })
                }
              />
            </>
          )}

          <button style={primaryButton} onClick={handleSubmit}>
            Register
          </button>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #ddd",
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

export default Signup;
