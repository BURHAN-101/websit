import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import { useProducts } from "../../context/ProductContext";
import { fmt, fmtDate, statusColor } from "../../utils/helpers";

const STATUSES = ["all", "processing", "shipped", "delivered", "cancelled"];

export default function AdminOrders() {
  const { orders, updateOrderStatus } = useProducts();
  const [search, setSearch]   = useState("");
  const [status, setStatus]   = useState("all");
  const [expanded, setExpanded] = useState(null);

  const filtered = orders.filter(o => {
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) ||
                        o.userName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === "all" || o.status === status;
    return matchSearch && matchStatus;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-gray-900">Orders</h1>
        <p className="text-sm text-gray-500 mt-1">{orders.length} total orders</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            className="input-field pl-10" placeholder="Search order ID or customer..." />
        </div>
        <div className="flex gap-2 flex-wrap">
          {STATUSES.map(s => (
            <button key={s} onClick={() => setStatus(s)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize
                ${status === s ? "bg-navy-900 text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-gray-400"}`}>
              {s}
              {s !== "all" && (
                <span className="ml-1.5 text-xs opacity-60">
                  ({orders.filter(o => o.status === s).length})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Orders table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {["Order", "Customer", "Date", "Items", "Total", "Status", "Actions"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(o => (
                <>
                  <tr key={o.id}
                    className="hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => setExpanded(expanded === o.id ? null : o.id)}>
                    <td className="px-4 py-3.5">
                      <p className="font-mono text-xs font-semibold text-gray-900">{o.id}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-navy-800 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {o.userName.split(" ").map(n=>n[0]).join("")}
                        </div>
                        <span className="text-gray-800 font-medium">{o.userName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-gray-500 text-xs">{fmtDate(o.date)}</td>
                    <td className="px-4 py-3.5 text-gray-500">{o.items.length} item{o.items.length !== 1 ? "s" : ""}</td>
                    <td className="px-4 py-3.5 font-bold text-gray-900">{fmt(o.total)}</td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${statusColor(o.status)}`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5" onClick={e => e.stopPropagation()}>
                        <select
                          value={o.status}
                          onChange={e => updateOrderStatus(o.id, e.target.value)}
                          className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-white"
                        >
                          {STATUSES.filter(s => s !== "all").map(s => (
                            <option key={s} value={s} className="capitalize">{s}</option>
                          ))}
                        </select>
                        <ChevronDown size={14} className={`text-gray-400 transition-transform ${expanded === o.id ? "rotate-180" : ""}`} />
                      </div>
                    </td>
                  </tr>
                  {expanded === o.id && (
                    <tr key={`${o.id}-detail`} className="bg-brand-50">
                      <td colSpan={7} className="px-4 py-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Items Ordered</p>
                            <div className="space-y-1.5">
                              {o.items.map((item, i) => (
                                <div key={i} className="flex items-center justify-between bg-white rounded-lg px-3 py-2 text-sm">
                                  <span className="text-gray-700">{item.name} <span className="text-gray-400">×{item.qty}</span></span>
                                  <span className="font-semibold text-gray-900">{fmt(item.price * item.qty)}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Summary</p>
                            <div className="bg-white rounded-lg px-3 py-2.5 space-y-1 text-sm">
                              <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>{fmt(o.total - o.tax)}</span></div>
                              <div className="flex justify-between text-gray-600"><span>Tax</span><span>{fmt(o.tax)}</span></div>
                              <div className="flex justify-between font-bold text-gray-900 pt-1 border-t border-gray-100"><span>Total</span><span>{fmt(o.total)}</span></div>
                            </div>
                            <p className="text-xs text-gray-500 mt-2"><span className="font-medium">Ship to:</span> {o.address}</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-16 text-center text-gray-400 text-sm">No orders match your filters.</div>
          )}
        </div>
      </div>
    </div>
  );
}
