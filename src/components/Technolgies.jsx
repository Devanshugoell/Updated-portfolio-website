import {
    RiAngularjsFill,
  RiGithubLine,
  RiReactjsLine,
  RiTailwindCssFill,
} from "react-icons/ri";
import { RiJavascriptFill } from "react-icons/ri";
import { FaCss3Alt, FaHtml5 ,FaGitAlt } from "react-icons/fa";

const Technologies = () => {
  return (
    <>
      <div className="border-b border-neutral-900 pb-24">
        <h1 className="my-20 text-center font-light text-4xl sm:text-5xl lg:text-7xl xl:text-6xl">Technologies</h1>
        <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-8 md:gap-6 lg:gap-5">
          <div className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer">
            <FaHtml5 className="text-7xl text-[#F7611D] hover:scale-125 transition-transform duration-300" />
          </div>
          <div className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer">
            <FaCss3Alt className="text-7xl text-blue-400 hover:scale-125 transition-transform duration-300" />
          </div>
          <div className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer">
            <RiTailwindCssFill className="text-7xl text-cyan-400 hover:scale-125 transition-transform duration-300" />
          </div>
          <div className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer">
            <RiJavascriptFill className="text-7xl text-yellow-400 hover:scale-125 transition-transform duration-300" />
          </div>
          <div className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer">
            <FaGitAlt className="text-7xl text-[#F05133] hover:scale-125 transition-transform duration-300"/>
          </div>
          <div className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer">
            <RiGithubLine className="text-7xl text-white hover:scale-125 transition-transform duration-300" />
          </div>
          <div className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer" >
            <RiReactjsLine className="text-7xl text-cyan-400 hover:scale-125 transition-transform duration-300" />
          </div>
          <div className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer">
            <RiAngularjsFill className="text-7xl text-[#DE3641] hover:scale-125 transition-transform duration-300" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Technologies;
