const Footer = () => {
  return (
    <>
      <p className="mt-20 mb-10 text-center font-light text-4xl sm:text-5xl md:text-6xl">
        Get in Touch
      </p>
      <p className="text-center font-thin text-xl sm:text-xl md:text-3xl">
        For any kind of query fill the form below.
      </p>
      <form className="flex flex-col gap-4 my-8 justify-center items-center">
        <input
          type="text"
          className="rounded-xl p-3 max-w-xl min-w-[80vw] lg:min-w-[60vw]"
          placeholder="Enter Full Name"
        />
        <input
          type="text"
          className="rounded-xl p-3 max-w-xl min-w-[80vw] lg:min-w-[60vw]"
          placeholder="Enter Email"
        />
        <textarea className="rounded-xl max-w-xl p-3 min-w-[80vw] lg:min-w-[60vw]" rows="5" placeholder="Enter Message"></textarea>

        <button className="mx-auto rounded bg-purple-600 p-1 sm:px-2 md:px-4 md:py-2 font-semibold text-white hover:text-purple-600 hover:border hover:border-purple-700 hover:bg-transparent border border-transparent min-w-[10vw]  focus:outline-none">
          Submit
        </button>
      </form>
    </>
  );
};

export default Footer;
