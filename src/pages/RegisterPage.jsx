import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const { register, loading, error, setError } = useAuth();
  const navigate = useNavigate();

  const [name,     setName]     = useState("");
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await register(name, email, password);
    if (ok) navigate("/");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="bg-brand-400 text-navy-900 font-display font-bold text-lg px-3 py-1.5 rounded-lg">NX</div>
            <span className="font-display font-bold text-2xl text-gray-900">Nexus</span>
          </div>
          <h1 className="font-display font-bold text-2xl text-gray-900">Create your account</h1>
          <p className="text-gray-500 mt-1 text-sm">Join millions of happy shoppers</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)}
                     className="input-field" placeholder="Jane Smith" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <input type="email" value={email} onChange={e => { setError(null); setEmail(e.target.value); }}
                     className="input-field" placeholder="jane@example.com" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                     className="input-field" placeholder="Min. 8 characters" minLength={8} required />
            </div>
            <p className="text-xs text-gray-400">
              By creating an account you agree to our{" "}
              <a href="#" className="text-brand-600 hover:underline">Terms of Service</a> and{" "}
              <a href="#" className="text-brand-600 hover:underline">Privacy Policy</a>.
            </p>
            <button type="submit" disabled={loading}
                    className="w-full btn-primary py-3 text-base flex items-center justify-center gap-2">
              {loading ? "Creating account..." : <><UserPlus size={18} /> Create Account</>}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-brand-600 font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
