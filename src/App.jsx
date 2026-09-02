import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import ProtectedRoute from "./components/common/ProtectedRoute";
import Footer from "./components/common/Footer";

import Home from "./pages/public/Home";
import Events from "./pages/public/Events";
import EventDetails from "./pages/public/EventDetails";
import About from "./pages/public/About";
import Contact from "./pages/public/Contact";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import ParticipantDashboard from "./pages/participant/ParticipantDashboard";
import OrganizerDashboard from "./pages/organizer/OrganizerDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

import MyRegistrations from "./pages/participant/MyRegistrations";
import Notifications from "./pages/participant/Notifications";
import Certificates from "./pages/participant/Certificates";
import Profile from "./pages/participant/Profile";
import MyFeedback from "./pages/participant/MyFeedback";
import CheckIn from "./pages/participant/CheckIn";

import MyEvents from "./pages/organizer/MyEvents";
import CreateEvent from "./pages/organizer/CreateEvent";
import Attendance from "./pages/organizer/Attendance";
import MyCertificates from "./pages/organizer/MyCertificates";
import EventFeedback from "./pages/organizer/EventFeedback";

import EventsManagement from "./pages/admin/EventsManagement";
import UsersManagement from "./pages/admin/UsersManagement";
import Announcements from "./pages/admin/Announcements";
import Reports from "./pages/admin/Reports";
import FeedbackManagement from "./pages/admin/FeedbackManagement";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route
          path="/events/:id"
          element={<EventDetails />}
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Participant */}
        <Route
          path="/participant/dashboard"
          element={
            <ProtectedRoute roles={["participant"]}>
              <ParticipantDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/participant/registrations"
          element={<MyRegistrations />}
        />

        <Route
          path="/participant/notifications"
          element={<Notifications />}
        />

        <Route
          path="/participant/certificates"
          element={<Certificates />}
        />

        <Route
          path="/participant/profile"
          element={<Profile />}
        />

        <Route
          path="/participant/feedback"
          element={<MyFeedback />}
        />

        <Route
          path="/participant/events/:id/check-in"
          element={
            <ProtectedRoute roles={["participant"]}>
              <CheckIn />
            </ProtectedRoute>
          }
        />
        {/* Organizer */}
        <Route
          path="/organizer/dashboard"
          element={
            <ProtectedRoute roles={["organizer"]}>
              <OrganizerDashboard />
            </ProtectedRoute>
          }

        />
        <Route
          path="/organizer/events"
          element={<MyEvents />}
        />

        <Route
          path="/organizer/events/create"
          element={<CreateEvent />}
        />

        <Route
          path="/organizer/events/:id/edit"
          element={<CreateEvent />}
        />

        <Route
          path="/organizer/attendance"
          element={<Attendance />}
        />

        <Route
          path="/organizer/events/:id/attendance"
          element={<Attendance />}
        />

        <Route
          path="/organizer/certificates"
          element={<MyCertificates />}
        />

        <Route
          path="/organizer/events/:id/certificates"
          element={<MyCertificates />}
        />

        <Route
          path="/organizer/events/:eventId/feedback"
          element={<EventFeedback />}
        />

        {/* Admin */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/events"
          element={<EventsManagement />}
        />

        <Route
          path="/admin/users"
          element={<UsersManagement />}
        />

        <Route
          path="/admin/announcements"
          element={<Announcements />}
        />

        <Route
          path="/admin/reports"
          element={<Reports />}
        />

        <Route
          path="/admin/feedback"
          element={<FeedbackManagement />}
        />

        {/* Fallback */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
      <Footer />
    </>
  );
};

export default App;