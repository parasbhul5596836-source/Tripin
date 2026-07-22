import React, { useState } from "react";

const DestinationDetails = () => {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  const handleComment = () => {
    if (comment.trim() === "") return;

    setComments([...comments, comment]);
    setComment("");
  };

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Hero Image */}
      <div className="max-w-6xl mx-auto p-6">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600"
          alt="Destination"
          className="w-full h-[500px] object-cover rounded-2xl shadow-lg"
        />
      </div>

      {/* Destination Info */}
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-4xl font-bold mb-4 text-blue-700">
          Bali, Indonesia
        </h1>

        <p className="text-gray-600 leading-8 text-lg">
          Bali is one of the most beautiful tourist destinations in Asia.
          Famous for its breathtaking beaches, ancient temples, lush rice
          terraces, waterfalls, and vibrant nightlife, Bali attracts millions
          of travelers every year.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
          <div className="bg-blue-50 rounded-xl p-5 text-center">
            <h2 className="text-2xl font-bold text-blue-600">Country</h2>
            <p>Indonesia</p>
          </div>

          <div className="bg-green-50 rounded-xl p-5 text-center">
            <h2 className="text-2xl font-bold text-green-600">Best Time</h2>
            <p>April - October</p>
          </div>

          <div className="bg-yellow-50 rounded-xl p-5 text-center">
            <h2 className="text-2xl font-bold text-yellow-600">Language</h2>
            <p>Indonesian</p>
          </div>

          <div className="bg-red-50 rounded-xl p-5 text-center">
            <h2 className="text-2xl font-bold text-red-600">Rating</h2>
            <p>⭐⭐⭐⭐⭐</p>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-10">
          <h2 className="text-3xl font-bold mb-4">Highlights</h2>

          <ul className="list-disc pl-6 text-gray-600 space-y-3">
            <li>🏖 Beautiful White Sand Beaches</li>
            <li>🌄 Stunning Rice Terraces</li>
            <li>🛕 Ancient Hindu Temples</li>
            <li>🌊 Waterfalls and Nature Parks</li>
            <li>🍜 Delicious Indonesian Cuisine</li>
          </ul>
        </div>
      </div>

      {/* Comment Section */}
      <div className="max-w-6xl mx-auto bg-white mt-10 rounded-2xl shadow-md p-8 mb-10">
        <h2 className="text-3xl font-bold mb-6">
          Leave a Comment
        </h2>

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Type something..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="flex-1 border rounded-3xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleComment}
            className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Post
          </button>
        </div>

        {/* Display Comments */}
        <div className="mt-8 space-y-4">
          {comments.length === 0 ? (
            <p className="text-gray-500">
              No comments yet. Be the first to comment!
            </p>
          ) : (
            comments.map((item, index) => (
              <div
                key={index}
                className="bg-gray-100 rounded-lg p-4 shadow-sm"
              >
                <p>{item}</p>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
};

export default DestinationDetails;