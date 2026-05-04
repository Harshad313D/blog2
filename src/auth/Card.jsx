import React from 'react'

function Card({value}) {
  return (
    <>
      <div className="max-w-sm mx-auto bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <img
          className="w-full h-48 object-cover"
          src="https://via.placeholder.com/400x200"
          alt="Card Image"
        />

        <div className="p-5">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Card Title</h2>

          <p className="text-gray-600 text-sm mb-4">
            This is a simple card component built using Tailwind CSS. You can
            customize it easily.
          </p>

          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
            Read More 
          </button>
        </div>
      </div>
    </>
  );
}

export default Card
