import React, { useState } from "react";
import { TopSellingfakeData } from "../constants/fakedata";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const TopSelling = () => {
  const [showAll, setShowAll] = useState(false);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`full-${i}`} className="text-yellow-500" />);
    }

    if (halfStar) {
      stars.push(<FaStarHalfAlt key="half" className="text-yellow-500" />);
    }

    while (stars.length < 5) {
      stars.push(
        <FaRegStar key={`empty-${stars.length}`} className="text-gray-400" />
      );
    }

    return stars;
  };

  const displayedData = showAll
    ? TopSellingfakeData
    : TopSellingfakeData.slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl py-14 px-4">
      <div className="text-center py-5">
        <h2 className="text-4xl md:text-5xl capitalize font-extrabold mb-10">
          TOP SELLING
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
        {displayedData.map((item) => (
          <div key={item.id} className=" rounded-lg text-center">
            <div className="rounded-lg overflow-hidden ">
              {" "}
              <img
                src={item.image}
                alt={item.name}
                className="w-75 h-75 object-cover"
              />
            </div>
            <div className="m-2">
              <h3 className="text-start font-semibold text-xl py-1">
                {item.name}
              </h3>
              <div className="flex justify-start items-center mt-1 py-1">
                {renderStars(item.rating)}{" "}
                <span className="ml-2 text-sm text-gray-600">
                  {item.rating}/5
                </span>
              </div>
              <p className="text-start text-lg lg:text-2xl font-bold py-1">
                ₹{item.price}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center py-2 mt-4">
        <button
          className="border border-gray-400 rounded-full px-12 py-3 hover:bg-gray-100 transition"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show Less" : "View All"}
        </button>
      </div>
    </div>
  );
};

export default TopSelling;
