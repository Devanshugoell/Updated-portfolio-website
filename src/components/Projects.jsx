import { PROJECTS } from "../constants";
import { motion } from "framer-motion";

const Projects = () => {
  return (
    <>
      <div className="border-b border-neutral-900 pb-4 ">
        <motion.h2 viewport={{ once: true }}
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1 }} className="my-10 lg:my-20 text-center font-light text-4xl sm:text-5xl md:text-6xl">
          Projects
        </motion.h2>
        <div>
          {PROJECTS.map((project, index) => {
            return (
              <div
  key={index}
  className="mb-8 flex gap-8 flex-wrap justify-center lg:justify-around items-center"
>
                <motion.div initial={{ x: -100, opacity: 0 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  viewport={{ once: true }} className="w-full lg:w-1/4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="rounded-xl mx-auto h-full mt-auto cursor-pointer"
                  />
                </motion.div>
                <motion.div  initial={{ x: 100, opacity: 0 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  viewport={{ once: true }}  className="w-full lg:max-w-xl lg:w-3/4 flex flex-col">
                  <h4 className="mb-4 font-semibold text-2xl">
                    {project.title}
                  </h4>
                  <p className="mb-6 text-neutral-400">{project.description}</p>
                  <div className="flex gap-4">
                    <a
                      href="https://your-link-here.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="my-2 rounded bg-purple-600 py-1 px-2 sm:px-3 md:px-4 md:py-2 font-semibold text-white hover:text-purple-600 hover:border hover:border-purple-700 hover:bg-transparent border border-transparent"
                    >
                      Live Website
                    </a>
                    <a
                      href="https://your-link-here.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="my-2 rounded bg-purple-600 p-1 sm:px-2 md:px-4 md:py-2  font-semibold text-white hover:text-purple-600 hover:border hover:border-purple-700 hover:bg-transparent border border-transparent"
                    >
                      Source Code
                    </a>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Projects;
