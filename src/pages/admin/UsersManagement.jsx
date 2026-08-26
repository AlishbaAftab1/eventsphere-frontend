import { useEffect, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  Trash2,
  Loader2,
} from "lucide-react";
import { toast } from "react-toastify";

import api from "../../services/api";

const UsersManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const response = await api.get("/admin/users");

      if (response.data.success) {
        setUsers(response.data.users || []);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleStatusChange = async (
    userId,
    currentStatus
  ) => {
    try {
      setProcessingId(userId);

      const response = await api.patch(
        `/admin/users/${userId}/status`,
        {
          isActive: !currentStatus,
        }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        fetchUsers();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update user status."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleDelete = async (userId) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this user?"
    );

    if (!confirmed) return;

    try {
      setProcessingId(userId);

      const response = await api.delete(
        `/admin/users/${userId}`
      );

      if (response.data.success) {
        toast.success("User deleted successfully.");
        fetchUsers();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to delete user."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const getRoleBadge = (role) => {
    if (role === "admin") {
      return "bg-danger";
    }

    if (role === "organizer") {
      return "bg-primary";
    }

    return "bg-success";
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <Loader2
          size={40}
          className="spinner-border"
        />
        <p className="text-muted mt-3">
          Loading users...
        </p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h1 className="fw-bold">
          User Management
        </h1>

        <p className="text-muted">
          Manage participants, organizers and admin users.
        </p>
      </div>

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-0">
          {users.length === 0 ? (
            <div className="text-center py-5">
              <Users
                size={50}
                className="text-muted mb-3"
              />

              <h4>No users found</h4>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead>
                  <tr>
                    <th className="px-4">User</th>
                    <th>Username</th>
                    <th>Department</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th className="text-end px-4">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td className="px-4">
                        <strong>
                          {user.fullName}
                        </strong>

                        <div className="small text-muted">
                          {user.email}
                        </div>
                      </td>

                      <td>
                        @{user.username}
                      </td>

                      <td>
                        {user.department || "-"}
                      </td>

                      <td>
                        <span
                          className={`badge ${getRoleBadge(
                            user.role
                          )}`}
                        >
                          {user.role}
                        </span>
                      </td>

                      <td>
                        {user.isActive ? (
                          <span className="badge bg-success">
                            Active
                          </span>
                        ) : (
                          <span className="badge bg-secondary">
                            Suspended
                          </span>
                        )}
                      </td>

                      <td className="text-end px-4">
                        <div className="d-flex justify-content-end gap-2">
                          {user.role !== "admin" && (
                            <>
                              <button
                                type="button"
                                className={`btn btn-sm ${
                                  user.isActive
                                    ? "btn-outline-warning"
                                    : "btn-outline-success"
                                }`}
                                disabled={
                                  processingId ===
                                  user._id
                                }
                                onClick={() =>
                                  handleStatusChange(
                                    user._id,
                                    user.isActive
                                  )
                                }
                              >
                                {processingId ===
                                user._id ? (
                                  <Loader2
                                    size={15}
                                    className="spinner-border"
                                  />
                                ) : user.isActive ? (
                                  <>
                                    <UserX
                                      size={15}
                                      className="me-1"
                                    />
                                    Suspend
                                  </>
                                ) : (
                                  <>
                                    <UserCheck
                                      size={15}
                                      className="me-1"
                                    />
                                    Activate
                                  </>
                                )}
                              </button>

                              <button
                                type="button"
                                className="btn btn-sm btn-outline-danger"
                                disabled={
                                  processingId ===
                                  user._id
                                }
                                onClick={() =>
                                  handleDelete(
                                    user._id
                                  )
                                }
                              >
                                <Trash2 size={15} />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UsersManagement;