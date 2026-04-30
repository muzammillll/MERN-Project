import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { Users, Male, Female, TrendingUp, PieChart } from "lucide-react";

const API_BASE_URL = "https://mern-backend-bsv6.onrender.com/api/users";

const Analytics = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await axios.get(API_BASE_URL);
        setUsers(data);
      } catch (err) {
        console.error("Analytics fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // useMemo prevents recalculating stats on every minor re-render
  const stats = useMemo(() => {
    const total = users.length;
    const male = users.filter((u) => u.gender === "Male").length;
    const female = users.filter((u) => u.gender === "Female").length;
    const malePercent = total > 0 ? Math.round((male / total) * 100) : 0;
    const femalePercent = total > 0 ? Math.round((female / total) * 100) : 0;

    return { total, male, female, malePercent, femalePercent };
  }, [users]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-b-2 border-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <StatCard 
          title="Total Population" 
          value={stats.total} 
          icon={<Users className="text-blue-600" />} 
          color="bg-blue-50" 
        />
        <StatCard 
          title="Male Users" 
          value={stats.male} 
          subtitle={`${stats.malePercent}% of total`}
          icon={<TrendingUp className="text-indigo-600" size={20} />} 
          color="bg-indigo-50" 
        />
        <StatCard 
          title="Female Users" 
          value={stats.female} 
          subtitle={`${stats.femalePercent}% of total`}
          icon={<PieChart className="text-pink-600" size={20} />} 
          color="bg-pink-50" 
        />
      </div>

      {/* Visual Breakdown Section */}
      <div className="p-6 bg-white border border-gray-100 shadow-sm rounded-2xl">
        <h3 className="mb-6 text-lg font-bold text-gray-800">Gender Distribution</h3>
        
        <div className="space-y-4">
          <div className="flex justify-between text-sm font-medium">
            <span className="text-indigo-600">Male ({stats.malePercent}%)</span>
            <span className="text-pink-600">Female ({stats.femalePercent}%)</span>
          </div>
          
          {/* Custom Distribution Bar */}
          <div className="flex w-full h-4 overflow-hidden bg-gray-100 rounded-full">
            <div 
              style={{ width: `${stats.malePercent}%` }} 
              className="h-full transition-all duration-1000 ease-out bg-indigo-500"
            />
            <div 
              style={{ width: `${stats.femalePercent}%` }} 
              className="h-full transition-all duration-1000 ease-out bg-pink-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="flex items-center gap-2 p-3 text-sm text-gray-600 rounded-lg bg-gray-50">
              <div className="w-3 h-3 bg-indigo-500 rounded-full" />
              <span>Identified as Male</span>
            </div>
            <div className="flex items-center gap-2 p-3 text-sm text-gray-600 rounded-lg bg-gray-50">
              <div className="w-3 h-3 bg-pink-500 rounded-full" />
              <span>Identified as Female</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sub-component for clean code
const StatCard = ({ title, value, icon, color, subtitle }) => (
  <div className="p-6 transition-shadow bg-white border border-gray-100 shadow-sm rounded-2xl hover:shadow-md">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium tracking-wider text-gray-500 uppercase">{title}</p>
        <h2 className="mt-1 text-3xl font-bold text-gray-900">{value}</h2>
        {subtitle && <p className="mt-1 text-xs font-medium text-gray-400">{subtitle}</p>}
      </div>
      <div className={`${color} p-3 rounded-xl`}>
        {icon}
      </div>
    </div>
  </div>
);

export default Analytics;