import React from "react";
import { CircleLarge, CircleSmall } from "../constants/svg";
import CountUp from "react-countup";

const Shop = () => {
  return (
    <section className="bg-gray-100 py-8 md:py-20 px-4 padding text-center mt-20 relative">
      <div className="relative inline-block">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-black">
          FIND CLOTHES THAT MATCHES YOUR STYLE
        </h1>
        {CircleLarge}
      </div>
      <div className="relative mt-6 max-w-2xl mx-auto px-14">
        {CircleSmall}
        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
          Browse through our diverse range of meticulously crafted garments,
          designed to bring out your individuality and cater to your sense of
          style.
        </p>
      </div>
      <div className="mt-8">
        <button className="bg-black text-white px-14 py-4 rounded-full text-sm md:text-base font-medium hover:bg-gray-800 transition">
          Shop Now
        </button>
      </div>
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:justify-center gap-8 justify-items-center">
        <div className="px-5 lg:border-gray-300 lg:border-r text-center">
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-black">
            <CountUp end={200} duration={1} />+
          </h2>
          <p className="text-gray-600 mt-2">International Brands</p>
        </div>

        <div className="px-5 lg:border-gray-300 lg:border-r text-center">
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-black">
            <CountUp end={2000} duration={1} />+
          </h2>
          <p className="text-gray-600 mt-2">High-Quality Products</p>
        </div>

        <div className="px-5 text-center sm:col-span-2">
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-black">
            <CountUp end={30000} duration={1} separator="," />+
          </h2>
          <p className="text-gray-600 mt-2">Happy Customers</p>
        </div>
      </div>
    </section>
  );
};

export default Shop;
