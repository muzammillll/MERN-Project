import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = "https://mern-backend-bsv6.onrender.com/api/users";

const AddUser = () => {
  const navigate = useNavigate();

  // Unified form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gender: "Male",
  });

  const [status, setStatus] = useState({
    saving: false,
    error: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const saveUser = async (e) => {
    e.preventDefault();
    
    // UI-based validation (prevents alert popups)
    if (!formData.name || !formData.email) {
      setStatus({ ...status, error: "Please fill in all required fields." });
      return;
    }

    try {
      setStatus({ saving: true, error: null });
      await axios.post(API_BASE_URL, formData);
      navigate("/");
    } catch (err) {
      console.error("Save error:", err);
      setStatus({
        saving: false,
        error: "Failed to create user. Please try again.",
      });
    }
  };

  return (
    <div className="flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Card Header */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800">Add New User</h2>
          <p className="mt-1 text-gray-500">Enter the details to create a new profile</p>
        </div>

        {/* Error Message */}
        {status.error && (
          <div className="p-4 mb-6 text-sm text-red-700 border-l-4 border-red-500 rounded shadow-sm bg-red-50">
            {status.error}
          </div>
        )}

        <form onSubmit={saveUser} className="space-y-5">
          {/* Name Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Full Name
            </label>
            <input
              name="name"
              type="text"
              className="w-full p-3 transition-all bg-white border border-gray-300 outline-none rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g. Alex Johnson"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              className="w-full p-3 transition-all bg-white border border-gray-300 outline-none rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="alex@company.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Gender Select */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Gender
            </label>
            <select
              name="gender"
              className="w-full p-3 transition-all bg-white border border-gray-300 outline-none cursor-pointer rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 pt-4">
            <button
              type="submit"
              disabled={status.saving}
              className={`w-full py-3 px-4 bg-blue-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-[0.98] transition-all flex items-center justify-center ${
                status.saving ? "opacity-70 cursor-wait" : ""
              }`}
            >
              {status.saving ? (
                <>
                  <svg className="w-5 h-5 mr-3 text-white animate-spin" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Processing...
                </>
              ) : (
                "Create User"
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="w-full px-4 py-3 font-semibold text-gray-600 transition-all bg-gray-100 rounded-xl hover:bg-gray-200"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUser;