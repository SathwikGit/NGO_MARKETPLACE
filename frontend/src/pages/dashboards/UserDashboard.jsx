import { useNavigate } from "react-router-dom";
import UserDetails from "../../components/UserDetails";
import DashboardLayout from "../../components/DashboardLayout";
import DashboardCard from "../../components/DashboardCard";

function UserDashboard() {
  const navigate = useNavigate();

  return (
    <div>
      <UserDetails />

      <DashboardLayout title="User Dashboard">
        <DashboardCard
          title="My Past Donations"
          onClick={() => alert("Coming Soon")}
        />

        <DashboardCard
          title="Donate to NGOs"
          onClick={() => alert("Coming Soon")}
        />

        <DashboardCard
          title="Marketplace"
          onClick={() => alert("Coming Soon")}
        />

        <DashboardCard
          title="My Surplus Listings"
          onClick={() => navigate("/surplus")}
        />

        <DashboardCard title="Profile" onClick={() => alert("Coming Soon")} />

        <DashboardCard
          title="Notifications"
          onClick={() => alert("Coming Soon")}
        />
      </DashboardLayout>
    </div>
  );
}

export default UserDashboard;
