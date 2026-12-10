import { useState } from "react";
import {
  HiMenu,
  HiChartPie,
  HiViewBoards,
  HiInbox,
  HiUser,
  HiShoppingBag,
  HiSparkles,
} from "react-icons/hi";
import { BiBuoy } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function SidebarComponent({getstarted}) {
  const [collapsed, setCollapsed] = useState(true);
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();
  const isExpanded = !collapsed || hovered;

  const handleNavigate = (link) => {
    setHovered(false);
    if (getstarted) {
      getstarted(link);
    } else {
      navigate(link);
    }
  };
  
  return (
    <div className={`${collapsed ? "w-16" : "w-64"} shrink-0 relative z-40 transition-all duration-200`}>
      <aside
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`min-h-screen h-full overflow-hidden transition-all duration-200 ${
          isExpanded ? "w-64 shadow-xl" : "w-16 shadow-lg"
        } ${collapsed && hovered ? "absolute left-0 top-0" : ""} bg-[#ffffff] dark:bg-customBlack`}
      >
        {/* Header */}
        <div className="flex items-center justify-start p-4 border-b border-gray-700 bg-[#ffffff] dark:bg-customBlack dark:text-customLavender gap-4">
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? "Pin menu open" : "Collapse menu"}
          >
            <HiMenu className="w-6 h-6 shrink-0" />
          </button>
          <div className="font-segoe whitespace-nowrap">
              {isExpanded ? "Menu" : ""}
          </div>
          
        </div>

        {/* Menu */}
        <nav className="flex flex-col px-2 py-4 space-y-2 text-sm">
          
          <SidebarLink link="/dashboard" onClick={handleNavigate} icon={HiChartPie} label="Dashboard" expanded={isExpanded} />
          <SidebarLink link="/income" onClick={handleNavigate} icon={HiViewBoards} label="Income" expanded={isExpanded} />
          <SidebarLink link="/expense" onClick={handleNavigate} icon={HiInbox} label="Expense" expanded={isExpanded} />
          <SidebarLink link="/budget" onClick={handleNavigate} icon={HiUser} label="Budget" expanded={isExpanded} />
          <SidebarLink link="/report" onClick={handleNavigate} icon={HiShoppingBag} label="Report" expanded={isExpanded} />
          <SidebarLink link="/upload" onClick={handleNavigate} icon={HiSparkles} label="Auto-Filling" expanded={isExpanded} isNew={true} />
          

          <div className="border-t border-gray-700 pt-4 space-y-2">
            <SidebarLink
              onClick={() => toast.info("All features are already enabled in this version.")}
              icon={HiChartPie}
              label="Upgrade to Pro"
              expanded={isExpanded}
            />
            <SidebarLink
              onClick={() => toast.info("Need help? Check the Reports or Auto-Filling guide, or contact aditya37100@gmail.com.")}
              icon={BiBuoy}
              label="Help"
              expanded={isExpanded}
            />
          </div>
        </nav>
      </aside>
    </div>
  );
}

function SidebarLink({ icon: Icon, label, expanded, onClick, link, isNew = false }) {
  return (
    <button
      type="button"
      onClick={() => {
        if (onClick) {
          onClick(link);
        }
      }}
      title={label}
      className="flex items-center w-full p-2 text-!customLavender rounded hover:bg-[#cccccc] dark:hover:bg-gray-700 transition-colors relative whitespace-nowrap"
    >
      <Icon className="w-5 h-5 shrink-0" />
      {expanded && (
        <div className="flex items-center ml-3">
          <span>{label}</span>
          {isNew && (
            <span className="ml-2 px-2 py-1 text-xs bg-gradient-to-r from-customBlue to-custom1Blue text-white rounded-full font-medium animate-pulse">
              NEW
            </span>
          )}
        </div>
      )}
    </button>
  );
}
