import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Package, ShoppingBag, Users,
  BarChart2, ChevronRight, LogOut, Store,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const NAV_ITEMS = [
  { label: "Dashboard",  to: "/admin",           icon: LayoutDashboard },
  { label: "Products",   to: "/admin/products",  icon: Package },
  { label: "Orders",     to: "/admin/orders",    icon: ShoppingBag },
  { label: "Customers",  to: "/admin/users",     icon: Users },
  { label: "Analytics",  to: "/admin/analytics", icon: BarChart2 },
];

export default function AdminSidebar() {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();

  return (
    <aside className="w-60 bg-navy-900 min-h-screen flex flex-col flex-shrink-0">
      {/* Brand */}
      <div className="px-5 py-5 border-b border-navy-700">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-brand-400 text-navy-900 font-display font-bold text-sm px-2 py-1 rounded">NX</div>
          <span className="font-display font-bold text-white text-lg group-hover:text-brand-400 transition-colors">
            Admin
          </span>
        </Link>
        <p className="text-xs text-gray-500 mt-1">Management Console</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {NAV_ITEMS.map(({ label, to, icon: Icon }) => {
          const active = pathname === to || (to !== "/admin" && pathname.startsWith(to));
          return (
            <Link
              key={to}
              to={to}
              className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg
                          text-sm font-medium transition-all group
                          ${active
                            ? "bg-brand-400 text-navy-900"
                            : "text-gray-400 hover:bg-navy-700 hover:text-white"}`}
            >
              <div className="flex items-center gap-3">
                <Icon size={17} className={active ? "text-navy-900" : "text-gray-500 group-hover:text-white"} />
                {label}
              </div>
              {active && <ChevronRight size={14} />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-5 space-y-1 border-t border-navy-700 pt-4">
        <Link to="/" className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-400
                                hover:bg-navy-700 hover:text-white rounded-lg transition-colors">
          <Store size={17} /> View Store
        </Link>
        <button onClick={logout}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-400
                           hover:bg-red-900/40 hover:text-red-400 rounded-lg transition-colors">
          <LogOut size={17} /> Sign Out
        </button>
        <div className="flex items-center gap-3 px-3 pt-3 mt-2 border-t border-navy-700">
          <div className="w-8 h-8 rounded-full bg-brand-400 text-navy-900 font-bold text-xs
                          flex items-center justify-center flex-shrink-0">
            {user?.name?.split(" ").map(n => n[0]).join("").slice(0, 2)}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white truncate">{user?.name}</p>
            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
