import { useNavigate } from "react-router-dom";
import UserDetails from "../../components/UserDetails";
import DashboardLayout from "../../components/DashboardLayout";
import DashboardCard from "../../components/DashboardCard";

function NgoDashboard() {
  const navigate = useNavigate();

  return (
    <div>
      <UserDetails />

      <DashboardLayout title="NGO Dashboard">
        <DashboardCard
          title="My Requests"
          onClick={() => alert("Coming Soon")}
        />

        <DashboardCard
          title="Request Surplus Items"
          onClick={() => alert("Coming Soon")}
        />

        <DashboardCard
          title="List Surplus Items"
          onClick={() => navigate("/surplus")}
        />

        <DashboardCard
          title="NGO Requests Portal"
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
      </DashboardLayout>
    </div>
  );
}

export default NgoDashboard;
