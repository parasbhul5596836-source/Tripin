import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { Search } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";


const places = [
    {
        name: "Mustang",
        country: "Nepal",
        image:
            "https://media.istockphoto.com/id/483146188/photo/rural-life-in-front-of-incredible-himalayas.jpg?s=612x612&w=0&k=20&c=uyjMW6JoAz86tghJer7tAY6OyauPhlIIB__wUzYJeSA=",
    },

    {
        name: "Kyoto",
        country: "Japan",
        image:
            "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    },
    {
        name: "Phuket",
        country: "Thailand",
        image:
            "https://images.unsplash.com/photo-1468413253725-0d5181091126?auto=format&fit=crop&w=1200&q=80",
    },
    {
        name: "Maldives",
        country: "Maldives",
        image:
            "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80",
    },
    {
        name: "Ha Long Bay",
        country: "Vietnam",
        image:
            "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80",
    },
    {
        name: "Taj Mahal",
        country: "India",
        image:
            "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80",
    },
    {
        name: "Great Wall",
        country: "China",
        image:
            "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=80",
    },
];

const Places = () => {
    const [search, setSearch] = useState("");

    const filteredPlaces = places.filter(
        (place) =>
            place.name.toLowerCase().includes(search.toLowerCase()) ||
            place.country.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            {/* Search Bar */}
            <div className="bg-gray-100 py-6">
                <div className="max-w-7xl mx-auto px-6 flex justify-center">
                    <div className="relative w-full max-w-2xl">
                        <Search
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                            size={20}
                        />

                        <input
                            type="text"
                            placeholder="Search destinations..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className=" w-full h-14 rounded-full
                            border-2 border-gray-300
                            bg-white
                            pl-12 pr-4
                            text-lg
                            shadow-md
                            transition-all duration-300 ease-in-out
                            hover:shadow-xl
                            hover:border-blue-400
                            focus:border-blue-500
                            focus:ring-4 focus:ring-blue-200
                            focus:shadow-xl
                            focus:outline-none"
                        />
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-10">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                    Explore Asia
                </h1>

                <p className="text-gray-500 mb-10">
                    Discover breathtaking destinations across Asia.
                </p>

                <div className="space-y-8">
                    {filteredPlaces.length > 0 ? (
                        filteredPlaces.map((place) => (
                            <div
                                key={place.name}
                                className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row"
                            >
                                {/* Image */}
                                <img
                                    src={place.image}
                                    alt={place.name}
                                    className="w-full md:w-48 h-36 object-cover rounded-l-2xl flex-shrink-0"
                                />

                                {/* Content */}
                                <div className="flex-1 p-8 flex flex-col justify-center">
                                    <h2 className="text-3xl font-bold text-gray-800">
                                        {place.name}
                                    </h2>

                                    <p className="text-lg text-gray-500 mt-2">
                                        📍 {place.country}
                                    </p>

                                    <p className="text-gray-600 mt-4 leading-7">
                                        Discover the beauty of <b>{place.name}</b>. Experience
                                        breathtaking landscapes, rich culture, delicious cuisine,
                                        and unforgettable adventures that make this destination one
                                        of Asia's most popular travel spots.
                                    </p>

                                    <div className="mt-6">
                                        <Link to="/destinationDetails" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition">
                                            Explore
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-lg text-gray-500">
                            No destinations found.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Places;