import React from 'react';

const Signup = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
    <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-xl p-8 shadow-lg">
      <h2 className="text-3xl font-bold text-center text-amber-500 mb-2">
        Create Account
      </h2>

      <p className="text-center text-gray-400 mb-6">
        Join us and start shopping today!
      </p>

      <form className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-sm mb-2 text-gray-300">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Enter your full name"
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm mb-2 text-gray-300">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm mb-2 text-gray-300">
            Password
          </label>
          <input
            type="password"
            placeholder="Create a password"
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-sm mb-2 text-gray-300">
            Confirm Password
          </label>
          <input
            type="password"
            placeholder="Confirm your password"
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Terms */}
        <div className="flex items-center gap-2">
          <input type="checkbox" id="terms" />
          <label htmlFor="terms" className="text-sm text-gray-400">
            I agree to the Terms & Conditions
          </label>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-amber-500 text-black font-semibold py-3 rounded-lg hover:bg-amber-400 transition"
        >
          Create Account
        </button>
      </form>

      <p className="text-center text-gray-400 mt-6">
        Already have an account?{" "}
        <a href="/login" className="text-amber-500 hover:underline">
          Login
        </a>
      </p>
    </div>
  </div>
  );
};

export default Signup;
