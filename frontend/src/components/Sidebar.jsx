import { NavLink } from "react-router-dom";

function Sidebar() {
  const role = localStorage.getItem("role");

  const commonLinks = [
    { name: "Marketplace", path: "/dashboard" },
    { name: "Profile", path: "/dashboard/profile" },
  ];

  const userLinks = [
    { name: "Donate", path: "/dashboard/donate" },
    { name: "My Donations", path: "/dashboard/donations" },
    { name: "My Surplus", path: "/dashboard/surplus" },
  ];

  const ngoLinks = [
    { name: "Surplus Inventory", path: "/dashboard/surplus" },
    { name: "Incoming Requests", path: "/dashboard/requests" },
    { name: "Analytics", path: "/dashboard/analytics" },
  ];

  const links =
    role === "NGO"
      ? [...commonLinks, ...ngoLinks]
      : role === "USER"
        ? [...commonLinks, ...userLinks]
        : commonLinks;

  return (
    <div
      style={{
        width: "260px",
        backgroundColor: "#1F5E3B",
        color: "white",
        padding: "30px 20px",
      }}
    >
      <h2 style={{ marginBottom: "40px" }}>NGO Marketplace</h2>

      {links.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          style={({ isActive }) => ({
            display: "block",
            marginBottom: "20px",
            padding: "10px",
            borderRadius: "6px",
            backgroundColor: isActive ? "#2E7D57" : "transparent",
            color: "white",
            textDecoration: "none",
          })}
        >
          {link.name}
        </NavLink>
      ))}

      <button
        onClick={() => {
          localStorage.clear();
          window.location.href = "/login";
        }}
        style={{
          marginTop: "40px",
          padding: "10px",
          width: "100%",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#F4A261",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Sidebar;
