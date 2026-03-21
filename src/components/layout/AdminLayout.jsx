import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import AdminSidebar from "../admin/AdminSidebar";

export default function AdminLayout() {
  const { isAdmin, isLoggedIn } = useAuth();

  if (!isLoggedIn) return <Navigate to="/login?next=/admin" replace />;
  if (!isAdmin)    return <Navigate to="/"                  replace />;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
