import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const API_BASE_URL = "http://localhost:5001/users";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Unified form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gender: "Male",
  });

  const [status, setStatus] = useState({
    loading: true,
    saving: false,
    error: null,
  });

  // Memoized fetch function
  const getUserById = useCallback(async () => {
    try {
      const { data } = await axios.get(`${API_BASE_URL}/${id}`);
      setFormData({
        name: data.name,
        email: data.email,
        gender: data.gender,
      });
      setStatus((prev) => ({ ...prev, loading: false }));
    } catch (err) {
      console.error("Fetch error:", err);
      setStatus({ loading: false, saving: false, error: "Failed to load user data." });
    }
  }, [id]);

  useEffect(() => {
    getUserById();
  }, [getUserById]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setStatus((prev) => ({ ...prev, saving: true, error: null }));

    try {
      await axios.patch(`${API_BASE_URL}/${id}`, formData);
      navigate("/");
    } catch (err) {
      console.error("Update error:", err);
      setStatus((prev) => ({ 
        ...prev, 
        saving: false, 
        error: "Could not update user. Please try again." 
      }));
    }
  };

  if (status.loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-gray-500 font-medium">Loading User Data...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">✏️ Edit User</h2>

        {status.error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 text-sm rounded-lg">
            {status.error}
          </div>
        )}

        <form onSubmit={handleUpdate} className="space-y-5">
          {/* Name Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
            <input
              name="name"
              type="text"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
            <input
              name="email"
              type="email"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              required
            />
          </div>

          {/* Gender Select */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Gender</label>
            <select
              name="gender"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={status.saving}
              className={`flex-1 bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition shadow-sm ${
                status.saving ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {status.saving ? "Saving..." : "Update User"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex-1 bg-gray-100 text-gray-700 py-2.5 rounded-lg font-semibold hover:bg-gray-200 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditUser;