import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layout/DashboardLayout";
import Marketplace from "./pages/Marketplace";
import Profile from "./pages/Profile";
import Surplus from "./pages/Surplus";
// import Donations from "./pages/Donations";
// import Requests from "./pages/Requests";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";

import Donate from "./pages/Donate";
import DonateDetails from "./pages/DonateDetails";
import Donations from "./pages/Donations";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboard routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Marketplace />} />
          <Route path="profile" element={<Profile />} />
          <Route path="surplus" element={<Surplus />} />
          <Route path="donate" element={<Donate />} />
          <Route path="donate/:id" element={<DonateDetails />} />
          <Route path="donations" element={<Donations />} />
          {/* <Route path="requests" element={<Requests />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
