import React, { useState } from "react";
import { BrowserRouter, Routes, Route, NavLink, useLocation, matchPath } from "react-router-dom";
import { Users, BarChart3, Settings as SettingsIcon, UserPlus, Edit3, Menu, X } from "lucide-react";

// Component Imports
import UserList from "./components/UserList";
import AddUser from "./components/AddUser";
import EditUser from "./components/EditUser";
import Analytics from "./components/Analytics";
import Settings from "./components/Settings";

const NAV_ROUTES = [
  { path: "/", label: "Users", icon: Users, subtitle: "Manage all users in your system", hidden: false },
  { path: "/analytics", label: "Analytics", icon: BarChart3, subtitle: "System insights", hidden: false },
  { path: "/settings", label: "Settings", icon: SettingsIcon, subtitle: "App configuration", hidden: false },
  { path: "/add", label: "Add User", icon: UserPlus, subtitle: "Create profile", hidden: true },
  { path: "/edit/:id", label: "Edit User", icon: Edit3, subtitle: "Update details", hidden: true },
];

function Layout() {
  const { pathname } = useLocation();
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const currentRoute = NAV_ROUTES.find(route => 
    matchPath({ path: route.path, end: true }, pathname)
  ) || { label: "Dashboard", subtitle: "Welcome" };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex min-h-screen bg-gray-50/50 text-gray-900">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">U</div>
              <h2 className="text-xl font-bold tracking-tight">User Management</h2>
            </div>
            <button onClick={closeSidebar} className="md:hidden p-1 text-gray-500"><X size={20}/></button>
          </div>

          <nav className="space-y-1 flex-1">
            {NAV_ROUTES.filter(r => !r.hidden).map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className={({ isActive }) => `
                  group flex items-center px-4 py-3 rounded-xl text-sm font-semibold transition-all
                  ${isActive ? "bg-blue-50 text-blue-700 ring-1 ring-blue-100" : "text-gray-500 hover:bg-gray-100"}
                `}
              >
                <item.icon size={18} className="mr-3" />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Responsive Header */}
        <header className="h-16 md:h-20 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
              <Menu size={24} />
            </button>
            <div>
              <h1 className="text-lg md:text-xl font-bold">{currentRoute.label}</h1>
              <p className="hidden sm:block text-xs text-gray-500">{currentRoute.subtitle}</p>
            </div>
          </div>
          <div className="h-8 w-8 md:h-10 md:w-10 rounded-full bg-blue-100 border border-blue-200" />
        </header>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 p-4 md:p-8">
            <Routes>
              <Route path="/" element={<UserList />} />
              <Route path="add" element={<AddUser />} />
              <Route path="edit/:id" element={<EditUser />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="settings" element={<Settings />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return <BrowserRouter><Layout /></BrowserRouter>;
}