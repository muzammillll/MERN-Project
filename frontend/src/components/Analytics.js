import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { Users, Male, Female, TrendingUp, PieChart } from "lucide-react";

const API_BASE_URL = "http://localhost:5001/users";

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
      <div className="h-64 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-lg font-bold text-gray-800 mb-6">Gender Distribution</h3>
        
        <div className="space-y-4">
          <div className="flex justify-between text-sm font-medium">
            <span className="text-indigo-600">Male ({stats.malePercent}%)</span>
            <span className="text-pink-600">Female ({stats.femalePercent}%)</span>
          </div>
          
          {/* Custom Distribution Bar */}
          <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden flex">
            <div 
              style={{ width: `${stats.malePercent}%` }} 
              className="h-full bg-indigo-500 transition-all duration-1000 ease-out"
            />
            <div 
              style={{ width: `${stats.femalePercent}%` }} 
              className="h-full bg-pink-500 transition-all duration-1000 ease-out"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg text-sm text-gray-600">
              <div className="w-3 h-3 rounded-full bg-indigo-500" />
              <span>Identified as Male</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg text-sm text-gray-600">
              <div className="w-3 h-3 rounded-full bg-pink-500" />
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
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-1">{value}</h2>
        {subtitle && <p className="text-xs text-gray-400 mt-1 font-medium">{subtitle}</p>}
      </div>
      <div className={`${color} p-3 rounded-xl`}>
        {icon}
      </div>
    </div>
  </div>
);

export default Analytics;