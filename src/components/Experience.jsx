import { EXPERIENCES } from "../constants";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Experience = () => {
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsSmallScreen(window.innerWidth < 400);
    checkScreen(); // run once
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <div className="border-b border-neutral-900 pb-4">
      <motion.h2
        viewport={{ once: true }}
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1 }}
        className="my-10 lg:my-20 text-center font-light text-4xl sm:text-5xl md:text-6xl"
      >
        Experience
      </motion.h2>
      <div>
        {EXPERIENCES.map((exp, index) => {
          const visibleTech = isSmallScreen
            ? exp.technologies.slice(1, 4) // only 3 on <400px
            : exp.technologies;

          return (
            <section
              key={index}
              className="mb-8 flex flex-wrap lg:justify-center"
            >
              <motion.div initial={{ x: -100, opacity: 0 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  viewport={{ once: true }} className="w-full lg:w-1/4">
                <p className="mb-2 text-neutral-400">{exp.year}</p>
              </motion.div>
              <motion.div initial={{ x: 100, opacity: 0 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  viewport={{ once: true }} className="w-full max-w-xl lg:w-3/4">
                <h6 className="mb-2 font-semibold text-lg">
                  <span
                    
                  >
                    {exp.role}
                  </span>
                  -
                  <span
                    initial={{ x: 100, opacity: 0 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    viewport={{ once: true }}
                    className="text-purple-400 text-lg"
                  >
                    {` ${exp.company}`}
                  </span>
                </h6>
                <p
  initial={{ x: 100, opacity: 0 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  viewport={{ once: true }}
>
  {exp.description}
</p>

<div
  initial={{ x: 100, opacity: 0 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  viewport={{ once: true }}
  className="flex flex-wrap gap-2"
>
  {visibleTech.map((tech, ind) => (
    <span
      key={ind}
      className="bg-neutral-800 text-purple-700 rounded-md p-1 my-2 
                 hover:bg-purple-700 hover:text-black cursor-default"
    >
      {tech}
    </span>
  ))}
</div>

              </motion.div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default Experience;
