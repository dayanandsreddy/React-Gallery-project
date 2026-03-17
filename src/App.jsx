import React, { useState } from "react";
import axios from "axios";

const App = () => {
  const [photos, setPhotos] = useState([]);

  const getData = async () => {
    const res = await axios.get(
      "https://picsum.photos/v2/list?page=2&limit=30",
    );
    setPhotos(res.data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* HERO SECTION */}
      <div className="text-center py-16">
        <h1 className="text-5xl font-bold tracking-wide">
          Creative Photo Gallery
        </h1>

        <p className="text-gray-400 mt-3">Discover beautiful photography</p>

        <button
          onClick={getData}
          className="mt-6 bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg shadow-lg transition"
        >
          Load Gallery
        </button>
      </div>

      {/* GALLERY */}
      <div className="px-10 pb-16 columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-5 space-y-5">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="relative group overflow-hidden rounded-xl shadow-xl break-inside-avoid"
          >
            <img
              src={photo.download_url}
              alt={photo.author}
              className="w-full rounded-xl transition duration-500 group-hover:scale-110"
            />

            {/* overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition flex items-end">
              <div className="p-4 opacity-0 group-hover:opacity-100 transition">
                <p className="font-semibold text-lg">{photo.author}</p>

                <p className="text-sm text-gray-300">
                  {photo.width} x {photo.height}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
