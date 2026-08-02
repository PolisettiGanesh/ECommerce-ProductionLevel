import { NavLink } from "react-router-dom";
import { Search, ShoppingCart, CircleUserRound } from "lucide-react";
import logo from "../assets/logo.jpg"; // replace with your logo

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">

          <img
            src={logo}
            alt="GreenBasket"
            className="h-10 w-10 object-contain"
          />

          <h1 className="text-3xl font-bold text-green-700">
            GreenBasket
          </h1>

        </NavLink>

        {/* Search */}

        <div className="hidden lg:flex items-center bg-gray-100 rounded-full px-4 py-3 w-[420px]">

          <Search size={20} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search fresh produce..."
            className="bg-transparent ml-3 w-full outline-none text-gray-700 placeholder:text-gray-400"
          />

        </div>

        {/* Navigation */}

        <div className="flex items-center gap-8">

          <NavLink
            to="/"
            className="text-green-700 font-semibold border-b-2 border-green-700 pb-1"
          >
            Home
          </NavLink>

          <NavLink
            to="/categories"
            className="text-gray-600 hover:text-green-700 transition"
          >
            Categories
          </NavLink>

          <NavLink
            to="/products"
            className="text-gray-600 hover:text-green-700 transition"
          >
            Products
          </NavLink>

          <NavLink
            to="/about"
            className="text-gray-600 hover:text-green-700 transition"
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className="text-gray-600 hover:text-green-700 transition"
          >
            Contact
          </NavLink>

          {/* Cart */}

          <div className="relative cursor-pointer">

            <ShoppingCart
              size={25}
              className="text-gray-700 hover:text-green-700 transition"
            />

            <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-green-600 text-white text-xs flex items-center justify-center">
              3
            </span>

          </div>

          {/* Profile */}

          <CircleUserRound
            size={27}
            className="cursor-pointer text-gray-700 hover:text-green-700 transition"
          />

        </div>

      </div>
    </nav>
  );
};

export default Navbar;
