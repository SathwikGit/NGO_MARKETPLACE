import { Link } from "react-router-dom";

function Landing() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      {/* NAVBAR */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "20px 60px",
          backgroundColor: "#1F5E3B",
          color: "white",
        }}
      >
        <h2>NGO Marketplace</h2>
        <div>
          <Link to="/login" style={{ marginRight: "20px", color: "white" }}>
            Login
          </Link>
          <Link to="/signup" style={{ color: "white" }}>
            Register
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "80px 60px",
          backgroundColor: "#F7F9F5",
        }}
      >
        <div style={{ maxWidth: "50%" }}>
          <h1 style={{ fontSize: "48px", color: "#1F5E3B" }}>
            Redistributing Surplus. Maximizing Impact.
          </h1>
          <p style={{ marginTop: "20px", fontSize: "18px" }}>
            Connecting NGOs through transparent surplus exchange and
            community-driven donations.
          </p>

          <div style={{ marginTop: "30px" }}>
            <Link to="/signup">
              <button
                style={{
                  padding: "12px 25px",
                  marginRight: "15px",
                  backgroundColor: "#1F5E3B",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Register as NGO
              </button>
            </Link>

            <Link to="/marketplace">
              <button
                style={{
                  padding: "12px 25px",
                  backgroundColor: "#F4A261",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Donate Now
              </button>
            </Link>
          </div>
        </div>

        <div
          style={{
            width: "400px",
            height: "300px",
            backgroundColor: "#DDE7DD",
            borderRadius: "20px",
          }}
        />
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: "80px 60px", textAlign: "center" }}>
        <h2 style={{ marginBottom: "50px", color: "#1F5E3B" }}>How It Works</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "30px",
          }}
        >
          <div style={cardStyle}>
            <h3>List Surplus</h3>
            <p>NGOs upload excess resources available for redistribution.</p>
          </div>

          <div style={cardStyle}>
            <h3>Request Resources</h3>
            <p>Other NGOs request items free or at subsidised rates.</p>
          </div>

          <div style={cardStyle}>
            <h3>Fund Impact</h3>
            <p>Donors support NGOs directly through transparent donations.</p>
          </div>
        </div>
      </section>

      {/* IMPACT STATS */}
      <section
        style={{
          padding: "60px",
          backgroundColor: "#1F5E3B",
          color: "white",
          textAlign: "center",
        }}
      >
        <h2>Our Impact</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "30px",
          }}
        >
          <div>
            <h3>128+</h3>
            <p>NGOs Registered</p>
          </div>
          <div>
            <h3>450+</h3>
            <p>Surplus Exchanges</p>
          </div>
          <div>
            <h3>₹3.2L+</h3>
            <p>Donations Facilitated</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          padding: "20px",
          textAlign: "center",
          backgroundColor: "#F7F9F5",
        }}
      >
        © 2026 NGO Marketplace. Building impact together.
      </footer>
    </div>
  );
}

const cardStyle = {
  backgroundColor: "#FFFFFF",
  padding: "30px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
};

export default Landing;
