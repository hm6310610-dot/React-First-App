
import React, { useState } from 'react'
import { NavLink, Link } from "react-router"
import { IoMdSearch } from "react-icons/io";

import {
  FaCaretDown,
  FaCartShopping,
  FaBars,
  FaXmark
} from "react-icons/fa6";
import DarkMode from "./DarkMode";

const Menulinks = [
  {
    id: 1,
    name: "Home",
    link: "/#"
  },
  {
    id: 2,
    name: "Shop",
    link: "/#shop"
  },
  {
    id: 3,
    name: "About",
    link: "/#about"
  },
  {
    id: 4,
    name: "Blogs",
    link: "/#blogs"
  },
]

const DropdownLinks = [
  {
    id: 1,
    name: "Trending Product",
    link: "/#trending-product"
  },
  {
    id: 2,
    name: "Best Selling",
    link: "/#best-selling"
  },
  {
    id: 3,
    name: "Top Rated",
    link: "/#top-rated"
  },
]

const Navbar = ({ handleOrderPopup }) => {

  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className='bg-white dark:bg-gray-900 dark:text-white duration-200 relative z-40'>

      <div className='flex py-4 px-4 items-center'>

        {/* Logo & Desktop Links */}
        <div className="container flex justify-between">

          <div className='flex justify-between items-center gap-4'>

            {/* Logo */}
            <Link onClick={() => window.scrollTo({
              top: 0,
              behavior: "smooth"
            })}
              to="/"
              className='text-primary font-semibold tracking-widest text-2xl uppercase sm:text-3xl'
            >
              Eshop
            </Link>

            {/* Desktop Navigation */}
            <div className='hidden lg:block'>

              <ul className='flex items-center gap-4'>

                {Menulinks.map((data) => (
                  <li key={data.id}>
                    <NavLink
                      to={data.link}
                      className="inline-block px-4 font-semibold text-gray-500 hover:text-black dark:hover:text-white duration-200"
                    >
                      {data.name}
                    </NavLink>
                  </li>
                ))}

                {/* Desktop Dropdown */}
                <li className="relative cursor-pointer group flex items-center gap-[2px] font-semibold text-gray-500 dark:hover:text-white py-2">

                  Quick Links

                  <FaCaretDown className='group-hover:rotate-180 duration-300' />

                  <div className='absolute z-[9999] top-full hidden group-hover:block w-[200px] rounded-md bg-white shadow-md dark:bg-gray-900 p-2 text-black dark:text-white'>

                    <ul className='space-y-2'>

                      {DropdownLinks.map((data) => (
                        <li key={data.id}>
                          <NavLink
                            to={data.link}
                            className="inline-block px-4 text-gray-500 dark:hover:text-white duration-200 w-full p-2 hover:bg-primary/20 rounded-md font-semibold"
                          >
                            {data.name}
                          </NavLink>
                        </li>
                      ))}

                    </ul>
                  </div>

                </li>

              </ul>

            </div>
          </div>
        </div>
        {/* Navbar Right Section */}
        <div className='flex items-center gap-4 mx-4 px-4'>

          {/* Search Bar */}
          <div className="relative group flex items-center">

            <input
              type="text"
              placeholder="Search..."
              className="search-bar"
            />

            <IoMdSearch
              className="absolute right-3 text-xl text-gray-600 dark:text-gray-400 cursor-pointer"
            />

          </div>

          {/* Cart Button */}
          <button className="relative p-3" onClick={handleOrderPopup}>
            <FaCartShopping className="text-xl text-gray-600 dark:text-gray-400 cursor-pointer" />

            <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
              4
            </div>
          </button>

          {/* Dark Mode */}
          <div className="flex items-center justify-center w-10 h-10 text-2xl duration-200">
            <DarkMode />
          </div>

          {/* Hamburger Menu - Right Side */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-2xl"
          >
            {open ? <FaXmark /> : <FaBars />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {open && (
        <div className="lg:hidden bg-white dark:bg-gray-900 shadow-lg p-4">

          <ul className="flex flex-col gap-4">

            {/* Mobile Menu Links */}
            {Menulinks.map((data) => (
              <li key={data.id}>
                <NavLink
                  to={data.link}
                  onClick={() => setOpen(false)}
                  className="block py-2 font-semibold text-gray-500 dark:hover:text-white"
                >
                  {data.name}
                </NavLink>
              </li>
            ))}

            {/* Mobile Quick Links Dropdown */}
            <li>

              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 py-2 font-semibold"
              >
                Quick Links

                <FaCaretDown
                  className={`duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
                />

              </button>

              {dropdownOpen && (
                <ul className="pl-4 space-y-2">

                  {DropdownLinks.map((data) => (
                    <li key={data.id}>
                      <NavLink
                        to={data.link}
                        onClick={() => {
                          setOpen(false);
                          setDropdownOpen(false);
                        }}
                        className="block py-2 text-gray-500 dark:hover:text-white"
                      >
                        {data.name}
                      </NavLink>
                    </li>
                  ))}

                </ul>
              )}

            </li>

          </ul>
        </div>
      )}

    </div>
  )
}

export default Navbar