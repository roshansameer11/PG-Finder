import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import BrowsePGs from "./pages/BrowsePGs";
import PGDetails from "./pages/PGDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";

function AppLayout() {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <>
      {location.pathname !== "/admin" && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/browse-pgs" element={<BrowsePGs />} />
        <Route path="/pg/:pgId" element={<PGDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              {user?.role === "ADMIN" ? (
                <AdminDashboard />
              ) : (
                <h2>Access denied.</h2>
              )}
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;