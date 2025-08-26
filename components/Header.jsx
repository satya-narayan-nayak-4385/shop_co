import React, { useState } from "react";
import { GoSearch } from "react-icons/go";
import { FiShoppingCart } from "react-icons/fi";
import { FaRegUserCircle } from "react-icons/fa";
import { BsList, BsX } from "react-icons/bs";
import { IoIosArrowDown } from "react-icons/io";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-5 py-7">
        <div className="flex justify-between items-center gap-20">
          <div className="text-3xl font-[800]">SHOP.CO</div>
          <nav className="hidden lg:flex gap-6 text-black font-normal text-md">
            <a href="#" className="flex gap-2 items-center">
              Shop <IoIosArrowDown />
            </a>
            <a href="#">On Sale</a>
            <a href="#">New Arrivals</a>
            <a href="#">Brands</a>
          </nav>
          <div className="hidden lg:flex items-center bg-gray-100 rounded-full px-6 py-3">
            <GoSearch className="text-gray-500 text-2xl" />
            <input
              type="text"
              placeholder="Search for products..."
              className="outline-none px-2 w-40 bg-gray-100"
            />
          </div>
        </div>
        <div className="flex items-center gap-4 text-xl">
          <FiShoppingCart size={23} className="cursor-pointer" />
          <FaRegUserCircle size={23} className="cursor-pointer" />
          <div
            className="lg:hidden text-2xl cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <BsX /> : <BsList />}
          </div>
        </div>
      </div>

      <div
        className={`lg:hidden fixed top-0 right-0 pt-3 h-full w-full bg-gray-100 z-40 transform transition-transform duration-500 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-4">
          <BsX
            className="text-3xl cursor-pointer"
            onClick={() => setMenuOpen(false)}
          />
        </div>

        <div className="px-8">
          <div className="flex items-center bg-white rounded-full px-4 py-2 w-full mt-6">
            <GoSearch className="text-gray-500 text-xl" />
            <input
              type="text"
              placeholder="Search..."
              className="outline-none px-2 bg-white w-full"
            />
          </div>
        </div>

        <nav className="flex flex-col gap-6 text-xl font-medium mt-10 px-8">
          <a href="#" className="hover:text-gray-600 flex gap-2 items-center">
            Shop <IoIosArrowDown />
          </a>
          <a href="#" className="hover:text-gray-600">
            On Sale
          </a>
          <a href="#" className="hover:text-gray-600">
            New Arrivals
          </a>
          <a href="#" className="hover:text-gray-600">
            Brands
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
