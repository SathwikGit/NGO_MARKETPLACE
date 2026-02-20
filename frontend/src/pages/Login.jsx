import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "USER") navigate("/dashboard");
      if (res.data.role === "NGO") navigate("/dashboard");
      if (res.data.role === "ADMIN") navigate("/admin");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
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
        <h1>Welcome Back</h1>
        <p style={{ marginTop: "20px", fontSize: "18px" }}>
          Continue building impact through surplus exchange and community
          donations.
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
            width: "400px",
            backgroundColor: "white",
            padding: "40px",
            borderRadius: "12px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ marginBottom: "30px", color: "#1F5E3B" }}>Login</h2>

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

          <button style={primaryButton} onClick={handleSubmit}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "20px",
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

export default Login;
