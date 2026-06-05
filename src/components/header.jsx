import { useState } from "react";
import { Bell, ChevronDown } from "lucide-react";
import { useLocation } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Convert route path to readable title
  const getTitle = () => {
    const path = location.pathname.replace("/", "");
    if (!path) return "Dashboard";

    return path
      .split("-")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div className="flex items-center justify-between w-full px-6 py-4 bg-white border-b sticky top-0 z-20">
      
      {/* LEFT: Page Title */}
      <h1 className="text-2xl font-semibold text-gray-900">
        {getTitle()}
      </h1>

      {/* RIGHT: Icons */}
      <div className="flex items-center gap-6 relative">

        {/* Notification Icon */}
        <div className="relative cursor-pointer">
          <Bell size={22} className="text-gray-700" />
          <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <div
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 cursor-pointer"
          >
            <img
              src="https://i.pravatar.cc/40"
              alt="profile"
              className="w-9 h-9 rounded-full"
            />
            <ChevronDown size={18} className="text-gray-600" />
          </div>

          {/* Dropdown Menu */}
          {open && (
            <div className="absolute right-0 mt-3 w-44 bg-white shadow-lg rounded-xl border p-2 z-50">
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100">
                Edit Profile
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100">
                Settings
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 text-red-600">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
