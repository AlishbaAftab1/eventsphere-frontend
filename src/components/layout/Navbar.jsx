import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Menu,
  X,
  User,
  LogOut,
  LayoutDashboard,
  Bell,
  Award,
  ClipboardList,
  PlusCircle,
  Users,
  BarChart3,
  Megaphone,
  MessageSquare,
} from "lucide-react";
import { toast } from "react-toastify";

import ThemeToggle from "../common/ThemeToggle";
import useAuth from "../../hooks/useAuth";
import api from "../../services/api";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();

    toast.success("Logged out successfully.");

    navigate("/");
  };

  const getDashboardPath = () => {
    if (user?.role === "admin") {
      return "/admin/dashboard";
    }

    if (user?.role === "organizer") {
      return "/organizer/dashboard";
    }

    return "/participant/dashboard";
  };

  /*
   * Organizer Attendance / Certificates
   *
   * These pages require an event ID.
   * Navbar links don't have an event ID, so we first get
   * the organizer's events and open the first suitable event.
   */
  const handleOrganizerEventNavigation = async (type) => {
    try {
      closeMenu();

      const response = await api.get("/events/organizer/my-events");

      if (!response.data?.success) {
        toast.error("Unable to load your events.");
        return;
      }

      const events = response.data.events || [];

      if (events.length === 0) {
        toast.info(
          type === "attendance"
            ? "Please create an event first to manage attendance."
            : "Please create an event first to manage certificates."
        );

        navigate("/organizer/events");
        return;
      }

      /*
       * Prefer approved/published events.
       * If none exists, use the first event.
       */
      const suitableEvent =
        events.find(
          (event) =>
            event.status === "approved" ||
            event.status === "published"
        ) || events[0];

      if (!suitableEvent?._id) {
        toast.error("Unable to find a valid event.");
        navigate("/organizer/events");
        return;
      }

      if (type === "attendance") {
        navigate(
          `/organizer/events/${suitableEvent._id}/attendance`
        );
      } else {
        navigate(
          `/organizer/events/${suitableEvent._id}/certificates`
        );
      }
    } catch (error) {
      console.error(
        "Organizer event navigation error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Failed to load your events."
      );
    }
  };

  return (
    <header className="site-navbar">
      <div className="container-custom navbar-inner">

        {/* BRAND */}
        <Link
          to="/"
          className="brand"
          onClick={closeMenu}
        >
          <span className="brand-icon">
            <CalendarDays size={20} />
          </span>

          <span>
            Event<span className="brand-highlight">Sphere</span>
          </span>
        </Link>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? (
            <X size={25} />
          ) : (
            <Menu size={25} />
          )}
        </button>

        {/* NAVIGATION */}
        <nav
          className={`navbar-links ${
            menuOpen ? "navbar-links-open" : ""
          }`}
        >

          {/* PUBLIC LINKS */}
          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/events" onClick={closeMenu}>
            Events
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>

          {/* LOGGED-IN USER LINKS */}
          {user && (
            <>
              <NavLink
                to={getDashboardPath()}
                onClick={closeMenu}
              >
                <LayoutDashboard size={16} />
                Dashboard
              </NavLink>

              {/* PARTICIPANT */}
              {user.role === "participant" && (
                <>
                  <NavLink
                    to="/participant/registrations"
                    onClick={closeMenu}
                  >
                    <ClipboardList size={16} />
                    My Registrations
                  </NavLink>

                  <NavLink
                    to="/participant/notifications"
                    onClick={closeMenu}
                  >
                    <Bell size={16} />
                    Notifications
                  </NavLink>

                  <NavLink
                    to="/participant/certificates"
                    onClick={closeMenu}
                  >
                    <Award size={16} />
                    Certificates
                  </NavLink>

                  <NavLink
                    to="/participant/profile"
                    onClick={closeMenu}
                  >
                    <User size={16} />
                    Profile
                  </NavLink>

                  <NavLink
                    to="/participant/feedback"
                    onClick={closeMenu}
                  >
                    <MessageSquare size={16} />
                    My Feedback
                  </NavLink>
                </>
              )}

              {/* ORGANIZER */}
              {user.role === "organizer" && (
                <>
                  <NavLink
                    to="/organizer/events"
                    onClick={closeMenu}
                  >
                    <CalendarDays size={16} />
                    My Events
                  </NavLink>

                  <NavLink
                    to="/organizer/events/create"
                    onClick={closeMenu}
                  >
                    <PlusCircle size={16} />
                    Create Event
                  </NavLink>

                  {/* ORGANIZER ATTENDANCE */}
                  <button
                    type="button"
                    className="nav-link"
                    onClick={() =>
                      handleOrganizerEventNavigation(
                        "attendance"
                      )
                    }
                  >
                    <Users size={16} />
                    Attendance
                  </button>

                  {/* ORGANIZER CERTIFICATES */}
                  <button
                    type="button"
                    className="nav-link"
                    onClick={() =>
                      handleOrganizerEventNavigation(
                        "certificates"
                      )
                    }
                  >
                    <Award size={16} />
                    Certificates
                  </button>
                </>
              )}

              {/* ADMIN */}
              {user.role === "admin" && (
                <>
                  <NavLink
                    to="/admin/events"
                    onClick={closeMenu}
                  >
                    <CalendarDays size={16} />
                    Events
                  </NavLink>

                  <NavLink
                    to="/admin/users"
                    onClick={closeMenu}
                  >
                    <Users size={16} />
                    Users
                  </NavLink>

                  <NavLink
                    to="/admin/announcements"
                    onClick={closeMenu}
                  >
                    <Megaphone size={16} />
                    Announcements
                  </NavLink>

                  <NavLink
                    to="/admin/reports"
                    onClick={closeMenu}
                  >
                    <BarChart3 size={16} />
                    Reports
                  </NavLink>

                  <NavLink
                    to="/admin/feedback"
                    onClick={closeMenu}
                  >
                    <ClipboardList size={16} />
                    Feedback
                  </NavLink>
                </>
              )}
            </>
          )}

          {/* ACTIONS */}
          <div className="navbar-actions">

            <ThemeToggle />

            {!user ? (
              <>
                <Link
                  to="/login"
                  className="nav-login"
                  onClick={closeMenu}
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="btn-primary-custom nav-register"
                  onClick={closeMenu}
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <Link
                  to={
                    user.role === "admin"
                      ? "/admin/profile"
                      : user.role === "organizer"
                        ? "/organizer/profile"
                        : "/participant/profile"
                  }
                  className="nav-user"
                  onClick={closeMenu}
                  title="Profile"
                >
                  <User size={18} />

                  <span>
                    {user.fullName || user.username}
                  </span>
                </Link>

                <button
                  type="button"
                  className="nav-logout"
                  onClick={handleLogout}
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </>
            )}

          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;