import React from "react";
import Navbar from "../components/Navbar";

const destinations = [
  {
    id: 1,
    name: "Taj Mahal",
    location: "Agra, India",
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800",
  },
  {
    id: 2,
    name: "Eiffel Tower",
    location: "Paris, France",
    image:
      "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800",
  },
  {
    id: 3,
    name: "Santorini",
    location: "Greece",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800",
  },
  {
    id: 4,
    name: "Burj Khalifa",
    location: "Dubai, UAE",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
  },
];

const Destination = () => {
  return (
    <>
      <Navbar/>
    <section className="bg-gray-100 min-h-screen py-16 px-6">
      
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Famous Tourist Destinations
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((place) => (
            <div
              key={place.id}
              className="group relative h-96 overflow-hidden rounded-2xl shadow-xl cursor-pointer"
            >
              {/* Image */}
              <img
                src={place.image}
                alt={place.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 p-6 text-white transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-2xl font-bold">{place.name}</h3>

                <p className="mt-2 text-gray-200">{place.location}</p>

                <button className="mt-5 px-5 py-2 bg-white text-black rounded-lg font-semibold opacity-0 group-hover:opacity-100 transition-all duration-500 hover:bg-yellow-400 hover:scale-105">
                  Explore
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
};

export default Destination;