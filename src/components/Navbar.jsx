import React from "react";
import { FaInstagram } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="mb-20 flex items-center justify-between pb-6">
      {/* <img src={logo} alt="Website Logo" className="lg:w-52 xl:w-60 md:w-48 sm:w-40 w-36 " /> */}

      <div>
        <h1 className="xl:text-[2rem] lg:text-3xl cursor-pointer md:text-2xl text-xl font-light text-purple-500 italic selection:bg-white selection:text-purple-600 fira-code">
          {"<Devanshu/>"}
        </h1>
      </div>
      <div className="m-8 flex items-center justify-center lg:gap-4 gap-0 md:gap-2 mr-0 ml-2 sm:ml-4 md:ml-6 lg:ml-8 lg:mr-8">
        <FaInstagram className=" mx-1 sm:mx-2 lg:mx-4 h-6 md:h-7 lg:h-10 xl:h-12 w-6 cursor-pointer text-gray-600 hover:text-pink-500 hover:scale-110" />
        <FaSquareXTwitter className=" mx-1 sm:mx-2 lg:mx-4 h-6 md:h-7 lg:h-10 xl:h-12 w-6  cursor-pointer text-gray-600 hover:text-blue-400 hover:scale-110" />
        <FaLinkedin className="mx-1 sm:mx-2 lg:mx-4 h-6 md:h-7 lg:h-10 xl:h-12 w-6  cursor-pointer text-gray-600 hover:text-blue-700 hover:scale-110" />
        <FaGithub className=" mx-1 sm:mx-2 lg:mx-4 h-6 md:h-7 lg:h-10 xl:h-12 w-6  cursor-pointer text-gray-600 hover:text-black hover:scale-125" />
      </div>
    </nav>
  );
};

export default Navbar;
