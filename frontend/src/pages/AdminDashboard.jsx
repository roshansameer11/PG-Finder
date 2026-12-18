import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import apiRequest from "../services/api";
import "./AdminDashboard.css";
import NotificationBell from "../components/NotificationBell";

const sections = [
  "Dashboard",
  "Users",
  "Owners",
  "PG Listings",
  "Bookings",
];

const endpoints = {
  Users: "/api/admin/users",
  Owners: "/api/admin/owners",
  "PG Listings": "/api/admin/pgs",
  Bookings: "/api/admin/bookings",
};

function AdminDashboard() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("Dashboard");
  const [data, setData] = useState([]);
  const [pendingOwners, setPendingOwners] = useState([]);
  const [pendingPGs, setPendingPGs] = useState([]);

  const [counts, setCounts] = useState({
    users: 0,
    owners: 0,
    pgs: 0,
    bookings: 0,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadDashboard() {
    try {
      const [
        users,
        owners,
        pgs,
        bookings,
        pendingOwnerList,
        pendingPGList,
      ] = await Promise.all([
        apiRequest("/api/admin/users"),
        apiRequest("/api/admin/owners"),
        apiRequest("/api/admin/pgs"),
        apiRequest("/api/admin/bookings"),
        apiRequest("/api/admin/pending-owners"),
        apiRequest("/api/admin/pgs/pending"),
      ]);

      setCounts({
        users: users.length,
        owners: owners.length,
        pgs: pgs.length,
        bookings: bookings.length,
      });

      setPendingOwners(pendingOwnerList);
      setPendingPGs(pendingPGList);
    } catch (error) {
      setMessage(error.message || "Unable to load dashboard.");
    }
  }

  async function loadSection(section) {
    setActiveSection(section);
    setMessage("");

    if (section === "Dashboard") {
      await loadDashboard();
      return;
    }

    setLoading(true);

    try {
      const result = await apiRequest(endpoints[section]);
      setData(result);
    } catch (error) {
      setMessage(error.message || "Unable to load records.");
      setData([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleAction(endpoint, method = "PUT") {
    try {
      await apiRequest(endpoint, { method });

      setMessage("Action completed successfully.");

      await loadDashboard();

      if (activeSection !== "Dashboard") {
        const result = await apiRequest(endpoints[activeSection]);
        setData(result);
      }
    } catch (error) {
      setMessage(error.message || "Action failed.");
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  const cards = [
    { title: "Total Users", value: counts.users, icon: "👥" },
    { title: "Total Owners", value: counts.owners, icon: "🏠" },
    { title: "Total PG Listings", value: counts.pgs, icon: "🏢" },
    { title: "Total Bookings", value: counts.bookings, icon: "📅" },
  ];

  // Display normal records in a table
  function renderTable(rows) {
    if (!Array.isArray(rows) || rows.length === 0) {
      return <p className="admin-empty">No records available.</p>;
    }

    const columns = Object.keys(rows[0]).filter(
      (key) =>
        typeof rows[0][key] !== "object" || rows[0][key] === null
    );

    return (
      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column}>{column}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr key={row.id || index}>
                {columns.map((column) => (
                  <td key={column}>
                    {String(row[column] ?? "-")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // Display pending records with approval buttons
  function renderPendingTable(rows, type) {
    if (!Array.isArray(rows) || rows.length === 0) {
      return <p className="admin-empty">No pending approvals.</p>;
    }

    const columns = Object.keys(rows[0]).filter(
      (key) =>
        typeof rows[0][key] !== "object" || rows[0][key] === null
    );

    return (
      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column}>{column}</th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr key={row.id || index}>
                {columns.map((column) => (
                  <td key={column}>
                    {String(row[column] ?? "-")}
                  </td>
                ))}

                <td>
                  <button
                    className="admin-approve"
                    onClick={() =>
                      handleAction(
                        type === "owner"
                          ? `/api/admin/approve-owner/${row.id}`
                          : `/api/admin/pgs/approve/${row.id}`
                      )
                    }
                  >
                    Approve
                  </button>

                  <button
                    className="admin-reject"
                    onClick={() =>
                      handleAction(
                        type === "owner"
                          ? `/api/admin/reject-owner/${row.id}`
                          : `/api/admin/pgs/reject/${row.id}`
                      )
                    }
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">

        <div className="admin-notification-area">
    <NotificationBell />
  </div>
        <h2>PG Finder</h2>
        <p className="admin-label">ADMIN PANEL</p>

        {sections.map((section) => (
          <button
            key={section}
            className={activeSection === section ? "active" : ""}
            onClick={() => loadSection(section)}
          >
            {section}
          </button>
        ))}

        <button className="admin-logout" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h1>{activeSection}</h1>
            <p>Manage your PG Finder platform</p>
          </div>

          <span>Administrator</span>
        </header>

        {message && (
          <p className="admin-message">{message}</p>
        )}

        {activeSection === "Dashboard" ? (
          <>
            <div className="admin-stats">
              {cards.map((card) => (
                <div className="admin-stat-card" key={card.title}>
                  <span>{card.icon}</span>
                  <div>
                    <p>{card.title}</p>
                    <h2>{card.value}</h2>
                  </div>
                </div>
              ))}
            </div>

            <section className="admin-section">
              <h2>Pending Owner Approvals</h2>
              {renderPendingTable(pendingOwners, "owner")}
            </section>

            <section className="admin-section">
              <h2>Pending PG Approvals</h2>
              {renderPendingTable(pendingPGs, "pg")}
            </section>
          </>
        ) : (
          <section className="admin-section">
            {loading ? (
              <p>Loading records...</p>
            ) : (
              renderTable(data)
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
