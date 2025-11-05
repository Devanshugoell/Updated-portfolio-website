import { motion } from "framer-motion";

const Footer = () => {
  return (
    <>
      <motion.p viewport={{ once: true }}
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1 }} className="my-10 lg:mt-20 mb-10 text-center font-light text-4xl sm:text-5xl md:text-6xl">
        Get in Touch
      </motion.p>
      <motion.p viewport={{ once: true }}
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1 }} className="text-center font-thin text-xl sm:text-xl md:text-3xl">
        For any kind of query fill the form below.
      </motion.p>
      <form className="flex flex-col gap-4 my-8 justify-center items-center w-full">
        <motion.input initial={{ x: -100, opacity: 0 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{duration: 0.5, ease: "linear" }}
  viewport={{ once: true }}
          type="text"
          className="
      rounded-xl 
      p-3 
      w-[90vw] sm:w-[80vw] md:w-[70vw] lg:w-[60vw] xl:w-[50vw] 
      max-w-xl 
      focus:outline-none focus:ring-2 focus:ring-purple-500
      transition text-black
    "
          placeholder="Enter Full Name"
        />

        <motion.input initial={{ x: 100, opacity: 0 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.5, ease: "linear" }}
  viewport={{ once: true }}
          type="text"
          className="
      rounded-xl 
      p-3 
      w-[90vw] sm:w-[80vw] md:w-[70vw] lg:w-[60vw] xl:w-[50vw] 
      max-w-xl 
      focus:outline-none focus:ring-2 focus:ring-purple-500
      transition text-black
    "
          placeholder="Enter Email"
        />

        <motion.textarea initial={{ x: -100, opacity: 0 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.5, ease: "linear" }}
  viewport={{ once: true }}
          rows="5"
          className="
      rounded-xl 
      p-3 
      w-[90vw] sm:w-[80vw] md:w-[70vw] lg:w-[60vw] xl:w-[50vw] 
      max-w-xl 
      focus:outline-none focus:ring-2 focus:ring-purple-500
      transition text-black
    "
          placeholder="Enter Message"
        ></motion.textarea>

        <button
          className="
      mx-auto 
      rounded 
      bg-purple-600 
      text-white 
      font-semibold 
      w-[40vw] sm:w-[30vw] md:w-[20vw] lg:w-[10vw] 
      px-2 py-1 sm:px-3  md:px-4 md:py-2 lg:py-3
      hover:text-purple-600 
      hover:border-2 hover:border-purple-700 hover:font-bold 
      hover:bg-transparent 
      transition 
      focus:outline-none
    "
          onClick={(e) => {
            e.preventDefault();
            alert("Form submission is currently disabled due to personal reasons.");
          }}
        >
          Submit
        </button>
      </form>
    </>
  );
};

export default Footer;
