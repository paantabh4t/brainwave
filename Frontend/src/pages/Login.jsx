import logo from "../assets/icons/logo.png"
import { Link } from "react-router-dom"

export default function Login() {
  return (
    <div className="min-h-screen bg-[#0b1220] flex items-center justify-center text-gray-200">
      
      {/* Login Card */}
      <div className="w-full max-w-md bg-[#0f1621] border border-gray-800 rounded-xl shadow-xl p-8">

        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <img
            src={logo}
            alt="AerialEye Logo"
            className="w-24 h-24 object-contain mb-2"
          />
          <h1 className="text-lg font-semibold tracking-wide">
            AerialEye Command Access
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Secure Defence Surveillance Platform
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4">

          {/* Username */}
          <div>
            <label className="text-xs text-gray-400">Username</label>
            <input
              type="text"
              placeholder="Enter username"
              className="w-full mt-1 px-3 py-2 bg-[#141c2b] border border-gray-700 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-xs text-gray-400">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full mt-1 px-3 py-2 bg-[#141c2b] border border-gray-700 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between text-xs text-gray-400">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-blue-500" />
              Remember me
            </label>
            <span className="hover:text-blue-400 cursor-pointer">
              Forgot password?
            </span>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full mt-4 bg-blue-600 hover:bg-blue-700 transition py-2 rounded-md font-medium"
          >
            Secure Login
          </button>

          {/* Signup Link */}
          <p className="text-xs text-center text-gray-400">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-blue-400 hover:text-blue-300 transition"
            >
              Request Access
            </Link>
          </p>

        </form>

        {/* Footer */}
        <p className="text-[10px] text-gray-500 text-center mt-6">
          Authorized personnel only. All access is monitored.
        </p>

      </div>
    </div>
  )
}