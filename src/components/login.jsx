import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

const ROLE_ROUTES = {
  admin: "/admin",
  security: "/security",
  faculty: "/faculty",
};

const TABS = [
  { key: "admin", label: "Admin/HR" },
  { key: "security", label: "Security" },
  { key: "faculty", label: "Faculty" },
];

export default function Login() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    // Demo login (replace with your API later)
    setTimeout(() => {
      navigate(ROLE_ROUTES[activeTab]);
    }, 500);
  }

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* LEFT PANEL */}
      <div className="bg-[#6E3B3B] flex flex-col items-center justify-center px-8 py-16 text-center">
        <h1 className="text-white text-3xl md:text-4xl font-bold leading-tight mb-8 max-w-lg">
          Smart Parking Guidance and Violation Detection System
        </h1>

        {/* School Logo */}
        <img
          src={logo}
          alt="St. Peter's College Logo"
          className="w-64 h-64 object-contain mb-6"
        />

      </div>

      {/* RIGHT PANEL */}
      <div className="bg-[#FBF1EE] flex items-center justify-center px-8 py-16">
        <div className="w-full max-w-sm">
          <div className="font-mono text-[11px] tracking-widest text-[#8B4F4F] font-semibold mb-2">
            WELCOME BACK
          </div>

          <h2 className="font-serif text-2xl font-bold text-[#4A2E2E] mb-1.5">
            Sign in to the console
          </h2>

          <p className="text-[#7A6461] text-[13px] mb-6">
            Select your account type and enter your campus credentials.
          </p>

          {/* Role Tabs */}
          <div className="flex bg-white border border-[#EAD9D4] rounded-lg p-1 mb-5">
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setActiveTab(t.key)}
                className={`flex-1 text-[13px] font-medium py-2 rounded-md transition ${
                  activeTab === t.key
                    ? "bg-[#8B6F6D] text-white shadow-sm"
                    : "text-[#8B6F6D] hover:bg-[#FBF1EE]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full bg-white border border-[#EAD9D4] rounded-lg px-4 py-3 text-[#4A2E2E] placeholder-[#B79E9A] outline-none focus:border-[#8B6F6D]"
            />

            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full bg-white border border-[#EAD9D4] rounded-lg px-4 py-3 text-[#4A2E2E] placeholder-[#B79E9A] outline-none focus:border-[#8B6F6D]"
            />

            <div className="flex items-center justify-between pt-2">
              <button
                type="submit"
                disabled={loading}
                className="bg-[#8B6F6D] text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-[#7A5F5D] transition disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Login"}
              </button>

              <a href="#" className="text-[#0000FF] text-sm hover:underline">
                Forgot Password?
              </a>
            </div>
          </form>

          <div className="text-center mt-8 text-sm text-[#8B6F6D]">
            Don't have an account?{" "}
            <Link to="/register" className="font-semibold underline">
              Create one here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}