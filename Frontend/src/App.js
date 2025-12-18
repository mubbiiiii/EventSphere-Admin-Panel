import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import AddEvent from "./pages/AddEvent";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import FetchUsers from "./pages/FetchUsers";
import ApproveUsers from "./pages/ApproveUsers";
import ApproveExhibitor from "./pages/ApproveExhibitor";
import FetchExhibitor from "./pages/FetchExhibitor";
import AddHall from "./pages/AddHall";
import Halllist from "./pages/HallList";
import BoothDirectory from "./pages/BoothDirectory";
import AddBooth from "./pages/AddBooth";
import AddVenue from "./pages/AddVenue";
import VenueList from "./pages/Venues";
import Layout from "./components/Layout";
import { jwtDecode } from "jwt-decode";
import ApproveBoothRequest from "./pages/ApproveBoothRequest";

const getUserRole = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const decoded = jwtDecode(token);
    return decoded.role;
  } catch {
    return null;
  }
};

const isAuthenticated = () => !!localStorage.getItem("token");

const PublicRoute = ({ children }) =>
  isAuthenticated() ? <Navigate to="/Dashboard" replace /> : children;

const PrivateRoute = ({ children, allowedRoles }) => {
  const role = getUserRole();
  if (!isAuthenticated()) return <Navigate to="/" replace />;
  if (allowedRoles && !allowedRoles.includes(role)) return <Navigate to="/Dashboard" replace />;
  return children;
};

export default function App() {
  const role = getUserRole();

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>

          <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/Signup" element={<PublicRoute><Signup /></PublicRoute>} />

          <Route path="/Dashboard" element={<PrivateRoute allowedRoles={["admin", "exhibitor"]}><Dashboard /></PrivateRoute>} />

          <Route path="/Events" element={<PrivateRoute allowedRoles={["admin", "exhibitor"]}><Events /></PrivateRoute>} />
          <Route path="/EventDetails/:id" element={<PrivateRoute allowedRoles={["admin", "exhibitor"]}><EventDetails /></PrivateRoute>} />
          <Route path="/AddEvent" element={<PrivateRoute allowedRoles={["admin"]}><AddEvent /></PrivateRoute>} />

          <Route path="/Users" element={<PrivateRoute allowedRoles={["admin"]}><FetchUsers /></PrivateRoute>} />
          <Route path="/ApproveUsers" element={<PrivateRoute allowedRoles={["admin"]}><ApproveUsers /></PrivateRoute>} />

          <Route path="/ApproveExhibitor" element={<PrivateRoute allowedRoles={["admin"]}><ApproveExhibitor /></PrivateRoute>} />
          <Route path="/FetchExhibitor" element={<PrivateRoute allowedRoles={["admin"]}><FetchExhibitor /></PrivateRoute>} />

          <Route path="/AddHall" element={<PrivateRoute allowedRoles={["admin"]}><AddHall /></PrivateRoute>} />
          <Route path="/HallList" element={<PrivateRoute allowedRoles={["admin"]}><Halllist /></PrivateRoute>} />

          <Route path="/BoothDirectory" element={<PrivateRoute allowedRoles={["admin"]}><BoothDirectory /></PrivateRoute>} />
          <Route path="/AddBooth" element={<PrivateRoute allowedRoles={["admin"]}><AddBooth /></PrivateRoute>} />
          <Route path="/ApproveBooth" element={<PrivateRoute allowedRoles={["admin"]}><ApproveBoothRequest /></PrivateRoute>} />

          <Route path="/VenueList" element={<PrivateRoute allowedRoles={["admin"]}><VenueList /></PrivateRoute>} />
          <Route path="/AddVenue" element={<PrivateRoute allowedRoles={["admin"]}><AddVenue /></PrivateRoute>} />
          <Route path="/AddVenue/:id" element={<PrivateRoute allowedRoles={["admin"]}><AddVenue /></PrivateRoute>} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}
