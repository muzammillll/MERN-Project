import React from "react";
import { Globe, Palette, Lock, Bell, ChevronRight } from "lucide-react";

const Settings = () => {
  const sections = [
    {
      title: "Preferences",
      items: [
        { icon: <Globe size={18} />, label: "Language", value: "English" },
        { icon: <Palette size={18} />, label: "Appearance", value: "System" },
      ]
    },
    {
      title: "Security",
      items: [
        { icon: <Lock size={18} />, label: "Two-Factor Auth", value: "Setup", highlight: true },
        { icon: <Bell size={18} />, label: "Notifications", value: "All" },
      ]
    }
  ];

  return (
    <div className="max-w-2xl space-y-8">
      {sections.map((section, idx) => (
        <div key={idx}>
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 px-1">
            {section.title}
          </h3>
          <div className="bg-gray-50 md:bg-white rounded-2xl border border-gray-100 overflow-hidden">
            {section.items.map((item, i) => (
              <button key={i} className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0 group">
                <div className="flex items-center gap-4">
                  <div className="text-gray-400 group-hover:text-blue-600 transition-colors">{item.icon}</div>
                  <span className="font-semibold text-gray-700">{item.label}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-sm ${item.highlight ? 'text-blue-600 font-bold' : 'text-gray-500'}`}>
                    {item.value}
                  </span>
                  <ChevronRight size={16} className="text-gray-300 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}
      <button className="w-full md:w-auto px-8 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg shadow-gray-200">
        Save Changes
      </button>
    </div>
  );
};

export default Settings;