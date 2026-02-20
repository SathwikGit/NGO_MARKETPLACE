import { useEffect, useState } from "react";
import API from "../services/api";

function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/auth/profile");
        setProfile(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProfile();
  }, []);

  if (!profile)
    return <div style={{ padding: "40px" }}>Loading profile...</div>;

  const isNGO = profile.role === "NGO";

  return (
    <div style={{ padding: "40px", maxWidth: "900px" }}>
      {/* Header */}
      {/* <div style={headerCard}>
        <div style={avatarCircle}>{profile.name?.charAt(0).toUpperCase()}</div>

        <div>
          <h2 style={{ margin: 0 }}>{profile.name}</h2>
          <p style={{ margin: "4px 0", color: "#666" }}>{profile.email}</p>
          <span style={roleBadge}>{profile.role}</span>
        </div>
      </div> */}

      {/* General Info */}
      <div style={sectionCard}>
        <h3 style={sectionTitle}>General Information</h3>

        <InfoRow label="Location" value={profile.location} />
        {isNGO ? (
          <>
            <InfoRow
              label="Organisation Type"
              value={profile.organizationType}
            />
            <InfoRow label="Mission" value={profile.missionStatement} />
          </>
        ) : (
          <>
            <InfoRow label="Age" value={profile.age} />
            <InfoRow label="Profession" value={profile.profession} />
          </>
        )}
      </div>

      {/* Impact Section */}
      <div style={sectionCard}>
        <h3 style={sectionTitle}>Impact & Activity</h3>

        {isNGO ? (
          <>
            <StatRow
              label="Total Requests Raised"
              value={profile.totalRequests}
            />
            <StatRow
              label="Total Donations Received"
              value={profile.totalDonations}
            />
            <StatRow label="Impact Score" value={profile.activityScore} />
          </>
        ) : (
          <>
            <StatRow
              label="Total Donations Made"
              value={profile.totalDonations}
            />
            <StatRow label="Activity Score" value={profile.activityScore} />
          </>
        )}
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div style={infoRow}>
      <span style={infoLabel}>{label}</span>
      <span style={infoValue}>{value || "Not provided"}</span>
    </div>
  );
}

function StatRow({ label, value }) {
  return (
    <div style={statRow}>
      <span>{label}</span>
      <strong>{value || 0}</strong>
    </div>
  );
}

const headerCard = {
  display: "flex",
  alignItems: "center",
  gap: "20px",
  backgroundColor: "white",
  padding: "30px",
  borderRadius: "14px",
  marginBottom: "30px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
};

const avatarCircle = {
  width: "70px",
  height: "70px",
  borderRadius: "50%",
  backgroundColor: "#1F5E3B",
  color: "white",
  fontSize: "28px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const roleBadge = {
  backgroundColor: "#E8F5E9",
  color: "#1F5E3B",
  padding: "6px 12px",
  borderRadius: "20px",
  fontSize: "13px",
  fontWeight: "600",
};

const sectionCard = {
  backgroundColor: "white",
  padding: "25px",
  borderRadius: "14px",
  marginBottom: "25px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
};

const sectionTitle = {
  marginBottom: "20px",
  color: "#1F5E3B",
};

const infoRow = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "12px",
  paddingBottom: "10px",
  borderBottom: "1px solid #f0f0f0",
};

const infoLabel = {
  fontWeight: "500",
  color: "#444",
};

const infoValue = {
  color: "#666",
};

const statRow = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "14px",
  fontSize: "15px",
};

export default Profile;
