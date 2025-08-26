import React from "react";
import { FaInstagram } from "react-icons/fa";
import { RiFacebookCircleLine } from "react-icons/ri";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-12 px-5 lg:px-20 pt-50 lg:pt-35">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 md:flex md:justify-around  md:justify-items-center">
        <div>
          <h2 className=" text-3xl lg:text-4xl font-[800] text-black mb-7">
            SHOP.CO
          </h2>
          <p className="mt-4 text-sm leading-6 mb-7">
            We have clothes that suit your style and <br />
            which you’re proud to wear. From <br />
            women to men.
          </p>

          <div className="flex items-center gap-4 mt-4 text-xl">
            <a href="#" className="text-black hover:text-blue-600 text-2xl">
              <RiFacebookCircleLine />
            </a>
            <a href="#" className="text-black hover:text-pink-500 text-2xl">
              <FaInstagram />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-black mb-7">HELP</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="text-black text-md">
                Privacy Statement
              </a>
            </li>
            <li>
              <a href="#" className="text-black text-md">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="#" className="text-black text-md">
                Cookie Policy
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
