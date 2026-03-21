export const fmt = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

export const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

export const clsx = (...classes) => classes.filter(Boolean).join(" ");

export const truncate = (str, n) =>
  str.length > n ? str.slice(0, n) + "…" : str;

export const discount = (orig, current) =>
  orig > current ? Math.round((1 - current / orig) * 100) : 0;

export const statusColor = (status) => ({
  delivered:  "bg-green-100 text-green-700",
  shipped:    "bg-blue-100 text-blue-700",
  processing: "bg-yellow-100 text-yellow-700",
  cancelled:  "bg-red-100 text-red-700",
}[status] ?? "bg-gray-100 text-gray-700");
