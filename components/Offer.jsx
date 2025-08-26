import React from "react";
import { MdOutlineEmail } from "react-icons/md";

const Offer = () => {
  return (
    <div className="max-w-7xl mx-auto p-5 z-10 relative top-40 lg:top-26">
      <div className=" bg-black rounded-2xl p-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-start">
            <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-extrabold leading-14">
              STAY UPTO DATE ABOUT
              <br className="hidden md:block" />
              OUR LATEST OFFERS
            </h2>
          </div>
          <div className="w-full lg:w-1/4 flex flex-col gap-4">
            <div className="flex items-center bg-white rounded-full px-6 py-3">
              <MdOutlineEmail className="text-gray-500 text-xl" />
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 outline-none px-2 bg-white text-sm md:text-base"
              />
            </div>
            <button className="bg-white text-black font-semibold rounded-full py-3 px-6 text-sm md:text-base">
              Send Me Notifications
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Offer;
