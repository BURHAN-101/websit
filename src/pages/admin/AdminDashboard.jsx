import { useProducts } from "../../context/ProductContext";
import { fmt, fmtDate, statusColor } from "../../utils/helpers";
import {
  Package, ShoppingBag, Users, DollarSign,
  TrendingUp, TrendingDown, ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";

function StatCard({ label, value, sub, icon: Icon, trend, color }) {
  const up = trend >= 0;
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={20} />
        </div>
      </div>
      {trend !== undefined && (
        <div className={`flex items-center gap-1 mt-3 text-xs font-medium
                         ${up ? "text-green-600" : "text-red-500"}`}>
          {up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {Math.abs(trend)}% vs last month
        </div>
      )}
    </div>
  );
}

export default function AdminDashboard() {
  const { products, orders, users, salesData } = useProducts();

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const recentOrders = [...orders].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);
  const lowStock     = products.filter(p => p.stock <= 10).slice(0, 5);

  const stats = [
    { label: "Total Revenue",  value: fmt(totalRevenue), sub: `${orders.length} orders`,     icon: DollarSign, color: "bg-green-50 text-green-600",  trend: 12.4 },
    { label: "Total Products", value: products.length,   sub: `${products.filter(p => p.stock <= 10).length} low stock`, icon: Package, color: "bg-blue-50 text-blue-600", trend: 3.1 },
    { label: "Total Orders",   value: orders.length,     sub: `${orders.filter(o => o.status === "processing").length} processing`, icon: ShoppingBag, color: "bg-amber-50 text-amber-600", trend: 8.7 },
    { label: "Customers",      value: users.filter(u => u.role === "customer").length, sub: "registered users", icon: Users, color: "bg-purple-50 text-purple-600", trend: 5.2 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-0.5">Welcome back — here's what's happening.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map(s => <StatCard key={s.label} {...s} />)}
      </div>

      {/* Revenue chart */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-semibold text-gray-900">Revenue Overview</h2>
            <p className="text-xs text-gray-400 mt-0.5">Monthly revenue (last 8 months)</p>
          </div>
          <Link to="/admin/analytics"
                className="text-xs text-brand-600 font-medium hover:text-brand-700 flex items-center gap-1">
            Full report <ArrowRight size={13} />
          </Link>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={salesData}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#ffa500" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#ffa500" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false}
                   tickFormatter={v => `$${v.toLocaleString()}`} />
            <Tooltip formatter={(v) => [fmt(v), "Revenue"]}
                     contentStyle={{ borderRadius: 8, border: "1px solid #f0f0f0", fontSize: 12 }} />
            <Area type="monotone" dataKey="revenue" stroke="#ffa500" strokeWidth={2.5}
                  fill="url(#revGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Recent orders + Low stock */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent orders */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <h2 className="font-semibold text-gray-900">Recent Orders</h2>
            <Link to="/admin/orders"
                  className="text-xs text-brand-600 font-medium hover:text-brand-700 flex items-center gap-1">
              View all <ArrowRight size={13} />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentOrders.map(order => (
              <div key={order.id} className="px-5 py-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{order.id}</p>
                  <p className="text-xs text-gray-400">{order.userName} · {fmtDate(order.date)}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className={`badge text-xs ${statusColor(order.status)}`}>
                    {order.status}
                  </span>
                  <span className="text-sm font-semibold text-gray-700">{fmt(order.total)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low stock */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <h2 className="font-semibold text-gray-900">Low Stock Alert</h2>
            <Link to="/admin/products"
                  className="text-xs text-brand-600 font-medium hover:text-brand-700 flex items-center gap-1">
              Manage <ArrowRight size={13} />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {lowStock.length === 0 ? (
              <p className="px-5 py-8 text-sm text-gray-400 text-center">All products well stocked ✓</p>
            ) : lowStock.map(p => (
              <div key={p.id} className="px-5 py-3 flex items-center gap-3">
                <img src={p.images[0]} alt={p.name}
                     className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{p.name}</p>
                  <p className="text-xs text-gray-400">{p.category}</p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <span className={`badge text-xs
                    ${p.stock === 0 ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"}`}>
                    {p.stock === 0 ? "Out of stock" : `${p.stock} left`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
