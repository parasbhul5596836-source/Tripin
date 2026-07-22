import React from "react";
import logo from "../assets/logo1.png";

const Login = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl overflow-hidden w-full max-w-5xl flex">
        
        {/* Left Side Image */}
        <div className="hidden md:flex w-1/2">
          <img
            src={logo}
            alt="Login"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Side Form */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            Welcome Back To Tripin
          </h2>
          <p className="text-gray-500 mb-8">
            Sign in to continue to your account.
          </p>

          <form className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 border rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3 border rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Remember & Forgot */}
            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember Me
              </label>

              <a href="/" className="text-blue-600 hover:underline">
                Forgot Password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-2xl hover:bg-blue-700 transition duration-300 font-semibold"
            >
              Login
            </button>
          </form>

          {/* Signup */}
          <p className="text-center text-gray-500 mt-6">
            Don't have an account?{" "}
            <a href="/" className="text-blue-600 font-semibold hover:underline">
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;