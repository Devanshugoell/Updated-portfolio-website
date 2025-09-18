import React from "react";
import logo from "../assets/logo.png";
import { FaInstagram } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="mb-20 flex items-center justify-between pb-6">
      {/* <img src={logo} alt="Website Logo" className="lg:w-52 xl:w-60 md:w-48 sm:w-40 w-36 " /> */}

      <div>
        <h1 className="xl:text-4xl lg:text-3xl cursor-pointer md:text-2xl text-lg font-light text-purple-500 italic selection:bg-white selection:text-black">
          {"<Devanshu/>"}
        </h1>
      </div>
      <div className="m-8 flex items-center justify-center lg:gap-4 gap-0 md:gap-2">
        <FaInstagram className=" mx-2 lg:mx-4 h-5 md:h-7 lg:h-10 xl:h-12 w-6 cursor-pointer text-gray-600 hover:text-pink-500" />
        <FaSquareXTwitter className=" mx-2 lg:mx-4 h-5 md:h-7 lg:h-10 xl:h-12 w-6  cursor-pointer text-gray-600 hover:text-blue-400" />
        <FaLinkedin className=" mx-2 lg:mx-4 h-5 md:h-7 lg:h-10 xl:h-12 w-6  cursor-pointer text-gray-600 hover:text-blue-700" />
        <FaGithub className=" mx-2 lg:mx-4 h-5 md:h-7 lg:h-10 xl:h-12 w-6  cursor-pointer text-gray-600 hover:text-black" />
      </div>
    </nav>
  );
};

export default Navbar;
