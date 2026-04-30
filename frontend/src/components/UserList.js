import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { UserPlus, Edit2, Trash2, Mail, User, Loader2 } from "lucide-react";

const API_BASE_URL = "https://mern-backend-bsv6.onrender.com/api/users";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await axios.get(API_BASE_URL);
      setUsers(data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await axios.delete(`${API_BASE_URL}/${id}`);
      setUsers(users.filter((u) => u._id !== id)); // Optimistic update
    } catch (error) {
      alert("Error deleting user");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Loader2 className="text-blue-600 animate-spin" size={40} />
        <p className="font-medium text-slate-500">Loading users...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl p-6 mx-auto">
      {/* Header Section */}
      <div className="flex flex-col items-start justify-between gap-4 mb-8 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
          <p className="text-sm text-slate-500">Manage your team members and their account permissions.</p>
        </div>

        <Link
          to="add"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-all shadow-sm shadow-blue-200"
        >
          <UserPlus size={18} />
          Add New User
        </Link>
      </div>

      {/* Main Content Card */}
      <div className="overflow-hidden bg-white border shadow-sm rounded-xl border-slate-200">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b bg-slate-50 border-slate-200">
                <th className="px-6 py-4 text-xs font-semibold tracking-wider uppercase text-slate-500">User</th>
                <th className="px-6 py-4 text-xs font-semibold tracking-wider uppercase text-slate-500">Gender</th>
                <th className="px-6 py-4 text-xs font-semibold tracking-wider text-right uppercase text-slate-500">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {users.map((user) => (
                <tr key={user._id} className="transition-colors hover:bg-slate-50/50 group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-10 h-10 font-bold text-blue-700 bg-blue-100 rounded-full">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-medium text-slate-900">{user.name}</div>
                        <div className="flex items-center gap-1 text-sm text-slate-500">
                          <Mail size={12} /> {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      user.gender === 'male' ? 'bg-indigo-100 text-indigo-700' : 'bg-pink-100 text-pink-700'
                    }`}>
                      {user.gender}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`edit/${user._id}`}
                        className="p-2 transition-colors rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50"
                        title="Edit User"
                      >
                        <Edit2 size={18} />
                      </Link>
                      <button
                        onClick={() => deleteUser(user._id)}
                        className="p-2 transition-colors rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                        title="Delete User"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {users.length === 0 && (
          <div className="py-20 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-slate-100 text-slate-400">
              <User size={32} />
            </div>
            <h3 className="text-lg font-medium text-slate-900">No users found</h3>
            <p className="text-slate-500">Get started by creating a new user account.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserList;