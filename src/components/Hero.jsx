import React from "react";
import DevanshuImage from "../assets/DevanshuImage.png";

const Hero = () => {
  return (
    <>
      <div className="border-b border-neutral-900 pb-4 lg:mb-36">
        <div className="flex flex-wrap ">
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <div className="flex flex-col items-center lg:items-start">
              <h1 className="pb-6 lg:pb-16 text-4xl sm:text-5xl lg:text-7xl font-thin tracking-tight lg:mt-16 ">
                Devanshu Goyal
              </h1>
              <span
                className="bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 
                 bg-clip-text text-transparent text-2xl sm:text-3xl md:text-4xl 
                 tracking-tight
                 hover:from-purple-300 hover:via-pink-500 hover:to-yellow-500"
              >
                FrontEnd Developer
              </span>

              <p className="my-2 max-w-xl py-6 font-light tracking-tighter text-neutral-600 lg:text-lg ">
                Computer science graduate seeking roles in web development.
                <br />
                Proficient in JavaScript and React Js used in web development
                including version control tools like Git, GitHub
              </p>
            </div>
          </div>
          <div className="w-full lg:w-1/2 lg:p-8 order-1 lg:order-2 mb-10 lg:bg-transparent">
            <div className="flex justify-center lg:justify-end">
              <img
                src={DevanshuImage}
                alt="DevanshuImage"
                className="w-40 md:w-56 lg:w-96 p-3 pb-1 bg-purple-500 lg:bg-transparent rounded-full lg:rounded-none "
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
