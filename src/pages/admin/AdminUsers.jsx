import { useState } from "react";
import { Search, Shield, User } from "lucide-react";
import { useProducts } from "../../context/ProductContext";
import { fmt, fmtDate } from "../../utils/helpers";

export default function AdminUsers() {
  const { users } = useProducts();
  const [search, setSearch] = useState("");

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-gray-900">Users</h1>
        <p className="text-sm text-gray-500 mt-1">{users.length} registered users</p>
      </div>

      <div className="relative mb-5 max-w-sm">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          className="input-field pl-10" placeholder="Search users..." />
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {["User", "Email", "Role", "Joined", "Orders", "Total Spent"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(u => (
                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
                        ${u.role === "admin" ? "bg-brand-400 text-navy-900" : "bg-gray-200 text-gray-600"}`}>
                        {u.avatar}
                      </div>
                      <span className="font-medium text-gray-900">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-gray-500">{u.email}</td>
                  <td className="px-4 py-3.5">
                    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full
                      ${u.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-gray-100 text-gray-600"}`}>
                      {u.role === "admin" ? <Shield size={11} /> : <User size={11} />}
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-gray-500 text-xs">{fmtDate(u.joined)}</td>
                  <td className="px-4 py-3.5 text-center">
                    <span className="font-semibold text-gray-900">{u.ordersCount}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="font-bold text-gray-900">{u.totalSpent > 0 ? fmt(u.totalSpent) : "—"}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
