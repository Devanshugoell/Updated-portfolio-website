import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const greetings = [
  "नमस्ते", // Hindi
  "Hello", // English
  "Hola", // Spanish
  "Bonjour", // French
  "Xin chào", // Vietnamese
  "Merhaba", // Turkish
  "नमस्कार", // Marathi
  "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", // Punjabi
  "வணக்கம்", // Tamil
];

const Preloader = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % greetings.length);
    }, 400); // change every 600ms

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 flex items-center justify-center bg-black z-50 overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.2 }}
          transition={{ duration: 0.3 }}
          className="text-purple-500 text-6xl select-none lora-font"
        >
          {greetings[index]}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

export default Preloader;
