import logo from "../assets/icons/logo.png"
import { Link } from "react-router-dom"

export default function Signup() {
  return (
    <div className="min-h-screen bg-[#0b1220] flex items-center justify-center text-gray-200">
      
      {/* Signup Card */}
      <div className="w-full max-w-md bg-[#0f1621] border border-gray-800 rounded-xl shadow-xl p-8">

        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <img
            src={logo}
            alt="AerialEye Logo"
            className="w-24 h-24 object-contain mb-2"
          />
          <h1 className="text-lg font-semibold tracking-wide">
            AerialEye Secure Registration
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Defence Surveillance Access Request
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4">

          {/* Full Name */}
          <div>
            <label className="text-xs text-gray-400">Full Name</label>
            <input
              type="text"
              placeholder="Enter full name"
              className="w-full mt-1 px-3 py-2 bg-[#141c2b] border border-gray-700 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-xs text-gray-400">Email Address</label>
            <input
              type="email"
              placeholder="Enter email"
              className="w-full mt-1 px-3 py-2 bg-[#141c2b] border border-gray-700 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Username */}
          <div>
            <label className="text-xs text-gray-400">Username</label>
            <input
              type="text"
              placeholder="Choose a username"
              className="w-full mt-1 px-3 py-2 bg-[#141c2b] border border-gray-700 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-xs text-gray-400">Password</label>
            <input
              type="password"
              placeholder="Create password"
              className="w-full mt-1 px-3 py-2 bg-[#141c2b] border border-gray-700 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-xs text-gray-400">Confirm Password</label>
            <input
              type="password"
              placeholder="Re-enter password"
              className="w-full mt-1 px-3 py-2 bg-[#141c2b] border border-gray-700 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Terms */}
          <div className="flex items-start gap-2 text-xs text-gray-400">
            <input type="checkbox" className="accent-blue-500 mt-1" />
            <span>
              I confirm that I am authorized to request access and agree to all
              security policies.
            </span>
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            className="w-full mt-4 bg-blue-600 hover:bg-blue-700 transition py-2 rounded-md font-medium"
          >
            Request Access
          </button>

          {/* Login Link */}
          <p className="text-xs text-center text-gray-400">
            Already have an account?{" "}
            <Link
              to="/"
              className="text-blue-400 hover:text-blue-300 transition"
            >
              Secure Login
            </Link>
          </p>

        </form>

        {/* Footer */}
        <p className="text-[10px] text-gray-500 text-center mt-6">
          All registrations are logged and subject to approval.
        </p>

      </div>
    </div>
  )
}

