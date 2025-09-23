import { EXPERIENCES } from "../constants";
import { useState, useEffect } from "react";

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
      <h2 className="my-20 text-center font-light text-4xl sm:text-5xl md:text-6xl">
        Experience
      </h2>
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
              <div className="w-full lg:w-1/4">
                <p className="mb-2 text-neutral-400">{exp.year}</p>
              </div>
              <div className="w-full max-w-xl lg:w-3/4">
                <h6 className="mb-2 font-semibold text-lg">
                  {exp.role} -{" "}
                  <span className="text-purple-400 text-lg">{exp.company}</span>
                </h6>
                <p>{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {visibleTech.map((tech, ind) => (
                    <span
                      key={ind}
                      className="bg-neutral-800 text-purple-700 rounded-md p-1 my-2 active:bg-purple-700 active:text-black"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default Experience;
