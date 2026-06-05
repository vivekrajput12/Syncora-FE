// import React from "react";
// import { NavLink, Outlet } from "react-router-dom";
// import { Home, LayoutGrid, MessageSquare, Users, Settings } from "lucide-react";

// const menuItems = [
//   { name: "Dashboard", path: "/dashboard", icon: <Home size={20} /> },
//   { name: "Boards", path: "/boards", icon: <LayoutGrid size={20} /> },
//   { name: "Chat", path: "/chat", icon: <MessageSquare size={20} /> },
//   { name: "Members", path: "/members", icon: <Users size={20} /> },
//   { name: "Settings", path: "/settings", icon: <Settings size={20} /> },
// ];

// const SideBar = () => {
//   return (
//     <div className="flex">
//       {/* Sidebar */}
//       <div className="w-64 h-screen bg-[#071421] text-white px-5 py-6 flex flex-col gap-8">
        
//         {/* Logo */}
//         <h1 className="text-xl font-semibold tracking-wide">Syncora</h1>

//         {/* Menu */}
//         <nav className="flex flex-col gap-2">
//           {menuItems.map((item) => (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               className={({ isActive }) =>
//                 `flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition 
//                 ${isActive ? "bg-[#132331] text-white" : "text-gray-300 hover:bg-[#0E1C29]"}`
//               }
//             >
//               {item.icon}
//               <span className="text-md">{item.name}</span>
//             </NavLink>
//           ))}
//         </nav>
//       </div>

//       {/* Content */}
//       <div className="flex-1 p-6 bg-[#F7F9FC] min-h-screen">
//         <Outlet />
//       </div>
//     </div>
//   );
// };

// export default SideBar;
import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Home, LayoutGrid, MessageSquare, Users, Settings } from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: <Home size={20} /> },
  { name: "Boards", path: "/chat", icon: <LayoutGrid size={20} /> },
  { name: "Chat", path: "/chat", icon: <MessageSquare size={20} /> },
  { name: "Members", path: "/chat", icon: <Users size={20} /> },
  { name: "Settings", path: "/chat", icon: <Settings size={20} /> },
];

const SideBar = () => {
  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="h-screen bg-[#071421] text-white px-2 py-6 flex flex-col gap-8
        transition-all duration-300
        w-16 md:w-64">

        {/* Logo */}
        <h1 className="text-xl font-semibold tracking-wide mb-4 hidden md:block">Syncora</h1>
        {/* Mini logo for collapsed (replace with your icon SVG if you have) */}
        <div className="block md:hidden mx-auto my-2">
          <span role="img" aria-label="logo">🔗</span>
        </div>

        {/* Menu */}
        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer transition 
                ${isActive ? "bg-[#132331] text-white" : "text-gray-300 hover:bg-[#0E1C29]"}`
              }
            >
              {item.icon}
              <span className="text-md hidden md:inline">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Content */}
      {/* <div className="flex-1 p-6 bg-[#F7F9FC] min-h-screen">
        <Outlet />
      </div> */}
    </div>
  );
};

export default SideBar;
