import UserDetails from "../../components/UserDetails";

function AdminDashboard() {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Admin Dashboard</h2>

      <UserDetails />

      <p>Manage users, NGOs, and system monitoring.</p>
    </div>
  );
}

export default AdminDashboard;
