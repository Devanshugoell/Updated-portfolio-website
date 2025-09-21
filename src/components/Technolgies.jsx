import {
  RiAngularjsFill,
  RiGithubLine,
  RiReactjsLine,
  RiTailwindCssFill,
} from "react-icons/ri";
import { RiJavascriptFill } from "react-icons/ri";
import { FaCss3Alt, FaHtml5, FaGitAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const Technologies = () => {

  // Framer motion variants for icon animation
  const iconVariants = (duration) => ({
    initial: { y: -10 },
    animate: {
      y: [10, -10],
      transition: {
        duration: duration,
        ease: "linear",
        repeat : 1,
        repeatType: "reverse",
      },
    },
  });

  return (
    <>
      <div className="border-b border-neutral-900 pb-24">
        <motion.h1
         viewport={{ once: true }}
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 100 }}
        transition={{ duration: 1.5 }}
        className="my-20 text-center font-light text-4xl sm:text-5xl md:text-6xl">
          Technologies
        </motion.h1>
        <motion.div 
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -100 }}
        transition={{ duration: 1.5}}
        className="flex flex-wrap items-center justify-center gap-10 sm:gap-8 md:gap-6 lg:gap-5">
          <motion.div 
          variants={iconVariants(2.5)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer">
            <FaHtml5 className="text-5xl md:text-6xl lg:text-7xl text-[#F7611D] hover:scale-125 transition-transform duration-300" />
          </motion.div>
          <motion.div
          variants={iconVariants(5)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer">
            <FaCss3Alt className="text-5xl md:text-6xl lg:text-7xl text-blue-400 hover:scale-125 transition-transform duration-300" />
          </motion.div>
          <motion.div
           variants={iconVariants(1)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer">
            <RiTailwindCssFill className="text-5xl md:text-6xl lg:text-7xl text-cyan-400 hover:scale-125 transition-transform duration-300" />
          </motion.div>
          <motion.div variants={iconVariants(2)}
          initial="initial"
          animate="animate" className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer">
            <RiJavascriptFill className="text-5xl md:text-6xl lg:text-7xl text-yellow-400 hover:scale-125 transition-transform duration-300" />
          </motion.div>
          <motion.div 
          variants={iconVariants(6)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer">
            <FaGitAlt className="text-5xl md:text-6xl lg:text-7xl text-[#F05133] hover:scale-125 transition-transform duration-300" />
          </motion.div>
          <motion.div
          variants={iconVariants(8)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer">
            <RiGithubLine className="text-5xl md:text-6xl lg:text-7xl text-white hover:scale-125 transition-transform duration-300" />
          </motion.div>
          <motion.div variants={iconVariants(8)}
          initial="initial"
          animate="animate" className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer">
            <RiReactjsLine className="text-5xl md:text-6xl lg:text-7xl text-cyan-400 hover:scale-125 transition-transform duration-300" />
          </motion.div>
          <motion.div variants={iconVariants(9)}
          initial="initial"
          animate="animate" className="rounded-2xl border-4 border-neutral-800 p-4 cursor-pointer">
            <RiAngularjsFill className="text-5xl md:text-6xl lg:text-7xl text-[#DE3641] hover:scale-125 transition-transform duration-300" />
          </motion.div>
        </motion.div>
      </div>
    </>
  );
};

export default Technologies;
