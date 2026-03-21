import { Link } from "react-router-dom";
import { Package, Mail, Twitter, Instagram, Github } from "lucide-react";

const footerLinks = {
  Shop: [
    { label: "All Products", to: "/products" },
    { label: "Electronics", to: "/products?category=electronics" },
    { label: "Fashion", to: "/products?category=fashion" },
    { label: "Kitchen & Home", to: "/products?category=kitchen" },
  ],
  Account: [
    { label: "My Account", to: "/account" },
    { label: "Order History", to: "/orders" },
    { label: "Wishlist", to: "/wishlist" },
    { label: "Track Package", to: "/orders" },
  ],
  Support: [
    { label: "Help Center", to: "#" },
    { label: "Returns & Refunds", to: "#" },
    { label: "Shipping Info", to: "#" },
    { label: "Contact Us", to: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-gray-400 mt-auto">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-brand-400 text-navy-900 font-display font-bold text-sm px-2 py-1 rounded">NX</div>
              <span className="font-display font-bold text-xl text-white">Nexus</span>
            </Link>
            <p className="text-sm leading-relaxed mb-4">
              Your one-stop destination for premium products at unbeatable prices.
            </p>
            <div className="flex items-center gap-3">
              {[Twitter, Instagram, Github].map((Icon, i) => (
                <a key={i} href="#" className="p-2 rounded-lg bg-navy-700 hover:bg-navy-600 text-gray-400 hover:text-white transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map(l => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm hover:text-brand-400 transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-10 pt-8 border-t border-navy-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h4 className="text-white font-semibold mb-1">Stay in the loop</h4>
            <p className="text-sm">Get deals and new product alerts in your inbox.</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 md:w-64 px-4 py-2 rounded-lg bg-navy-700 border border-navy-600
                         text-white placeholder-gray-500 text-sm focus:outline-none
                         focus:ring-2 focus:ring-brand-400"
            />
            <button className="btn-primary whitespace-nowrap">
              <Mail size={15} className="inline mr-1.5" />
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-700 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p>© {new Date().getFullYear()} Nexus Commerce. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
