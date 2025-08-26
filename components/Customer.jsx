import React from "react";
import Slider from "react-slick";
import { testimonials } from "../constants/fakedata";
import { NextArrow, PrevArrow } from "../constants/svg";

const Customer = () => {
  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div>
      <div className="text-center py-5">
        <h2 className="text-4xl md:text-5xl capitalize font-extrabold">
          OUR HAPPY CUSTOMERS
        </h2>
      </div>

      <div className="relative max-w-5xl mx-auto py-10 px-5 sm:px-10">
        <div className="absolute inset-0 z-0 flex justify-center items-center px-5 sm:px-10">
          <div className="w-full h-full bg-gray-100 rounded-br-4xl lg:rounded-br-full rounded-tl-4xl lg:rounded-tl-full"></div>
        </div>
        <div className="relative z-10">
          <Slider {...settings}>
            {testimonials.map((item) => (
              <div key={item.id} className="px-5 sm:px-10 text-center">
                <p className="text-black text-sm lg:text-lg lg:px-14 mb-6">
                  {item.text}
                </p>
                <h3 className="font-bold text-xl">{item.name}</h3>
                <p className="text-gray-500">{item.role}</p>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Customer;
