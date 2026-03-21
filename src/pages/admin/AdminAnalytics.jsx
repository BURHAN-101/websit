import { useProducts } from "../../context/ProductContext";
import { fmt } from "../../utils/helpers";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

const COLORS = ["#ffa500","#131f2e","#22c55e","#3b82f6","#a855f7","#ef4444","#f97316"];

export default function AdminAnalytics() {
  const { salesData, products, orders } = useProducts();

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const avgOrder     = orders.length ? totalRevenue / orders.length : 0;

  // Category breakdown
  const catMap = {};
  products.forEach(p => { catMap[p.category] = (catMap[p.category] || 0) + 1; });
  const categoryData = Object.entries(catMap).map(([name, value]) => ({ name, value }));

  // Revenue + orders combined
  const combinedData = salesData.map(d => ({ ...d, avgOrderValue: Math.round(d.revenue / d.orders) }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-gray-900">Analytics</h1>
        <p className="text-sm text-gray-500 mt-0.5">Sales performance overview</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Total Revenue",     value: fmt(totalRevenue) },
          { label: "Total Orders",      value: orders.length },
          { label: "Avg. Order Value",  value: fmt(avgOrder) },
        ].map(kpi => (
          <div key={kpi.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 text-center">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{kpi.label}</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Revenue + Orders trend */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <h2 className="font-semibold text-gray-900 mb-5">Revenue & Order Volume Trend</h2>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={combinedData}>
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#ffa500" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#ffa500" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false}
                   tickFormatter={v => `$${v.toLocaleString()}`} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #f0f0f0", fontSize: 12 }}
                     formatter={(v, n) => [n === "revenue" ? fmt(v) : v, n === "revenue" ? "Revenue" : "Orders"]} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="#ffa500" strokeWidth={2.5}
                  fill="url(#g1)" name="revenue" />
            <Bar  yAxisId="right" dataKey="orders" fill="#131f2e" opacity={0.7} name="orders" radius={[3,3,0,0]} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Bar: avg order value + Pie: category distribution */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-gray-900 mb-5">Avg. Order Value by Month</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={combinedData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false}
                     tickFormatter={v => `$${v}`} />
              <Tooltip formatter={v => [fmt(v), "Avg Order Value"]}
                       contentStyle={{ borderRadius: 8, border: "1px solid #f0f0f0", fontSize: 12 }} />
              <Bar dataKey="avgOrderValue" fill="#ffa500" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-gray-900 mb-5">Products by Category</h2>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                     paddingAngle={3} dataKey="value">
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #f0f0f0", fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {categoryData.map((c, i) => (
                <div key={c.name} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                         style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                    <span className="text-xs text-gray-600">{c.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-gray-700">{c.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
