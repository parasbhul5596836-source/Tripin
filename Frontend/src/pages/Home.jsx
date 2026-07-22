import React from 'react';
import Navbar from '../components/Navbar';
import logo from "../assets/logo1.png";
import logo2 from "../assets/pagelogo.png";
import { useNavigate, Link } from "react-router-dom";

const Home = () => {

  return (
    <div className="bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 items-center gap-12">

          {/* Left Content */}
          <div>
            <span className="inline-flex items-center gap-2 bg-orange-100 text-orange-500 px-5 py-2 rounded-full font-semibold text-sm">
              ✈ EXPLORE THE WORLD
            </span>

            <h1 className="mt-8 text-6xl font-extrabold text-[#081B4B] leading-tight">
              Welcome to
              <br />
              <span className="text-[#F4A300]">Tripin</span>
            </h1>

            <p className="mt-6 text-gray-600 text-xl leading-9 mb-10">
              Discover amazing places, plan your perfect trip
              <br />
              and create unforgettable memories with us.
            </p>

            <Link to="/places" className="mt-10 bg-[#F4A300] hover:bg-orange-500 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition duration-300">
              Explore Destinations →
            </Link>
          </div>

          {/* Right Image */}
          <div className="relative">

            <div className="overflow-hidden rounded-[70px] border-[5px] border-black">

              <img
                src={logo2}
                alt=""
                className="w-full h-[500px] object-cover"
              />

            </div>

          </div>

        </div>
      </section>

      {/* Features */}

      <section className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Card */}

          <Link to="/destination"
            className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 transition block"
          >

            <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center text-4xl">
              📍
            </div>

            <h3 className="mt-6 text-2xl font-bold text-[#081B4B]">
              Best Destinations
            </h3>

            <p className="mt-3 text-gray-500">
              Explore top destinations around the world.
            </p>
            </Link>

            {/* Card */}

            <div className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 transition">

              <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center text-4xl">
                💳
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#081B4B]">
                Best Prices
              </h3>

              <p className="mt-3 text-gray-500">
                Get the best deals and exclusive offers.
              </p>

            </div>

            {/* Card */}

            <div className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 transition">

              <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center text-4xl">
                🛡
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#081B4B]">
                Safe & Secure
              </h3>

              <p className="mt-3 text-gray-500">
                Your safety and security are our top priority.
              </p>

            </div>

            {/* Card */}

            <div className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 transition">

              <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center text-4xl">
                🎧
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#081B4B]">
                24/7 Support
              </h3>

              <p className="mt-3 text-gray-500">
                We're here to help you anytime, anywhere.
              </p>

            </div>

        </div>

      </section>

    </div>
  );
}

export default Home 