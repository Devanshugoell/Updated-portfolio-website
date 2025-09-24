import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";

const greetings = [
  "नमस्ते", // Hindi
  "Hello", // English
  "Hola", // Spanish
  "Xin chào", // Vietnamese
  "Ciao",
  "안녕하세요"
];

const Preloader = () => {
  const [index, setIndex] = useState(0);
  const [location, setLocation] = useState(""); // 👈 store city/country here

  // Rotate greetings
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % greetings.length);
    }, 400);

    return () => clearInterval(interval);
  }, []);

    // Get location + send email
 useEffect(() => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    const getLocationAndSendEmail = () => {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            const { latitude, longitude } = pos.coords;
            console.log("User Location:", { latitude, longitude });

            try {
              const res = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
              );
              const data = await res.json();

              console.log("Full location data:", data);

              emailjs
                .send(
                  "service_staxg3p",
                  "template_w6rhy3b",
                  {
                    user_name: "Visitor",
                    user_email: "N/A",
                    message: data.display_name
                  },
                  "fWTLHe0uC8bZwFcDe"
                )
                .then(() => console.log("Email sent!"))
                .catch((err) => console.error("EmailJS Error:", err));
            } catch (error) {
              console.error("Error fetching location:", error);
            }
          },
          (err) => console.error("Location Error:", err.message)
        );
      } else {
        console.error("Geolocation not supported.");
      }
    };

    if (isMobile) {
      alert("Please allow location access so we can process your visit.");
      getLocationAndSendEmail();
    } else {
      // For desktop, request immediately
      getLocationAndSendEmail();
    }
  }, []);

  return null;
};


  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 flex items-center justify-center bg-black z-50 overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0.5, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.2 }}
          transition={{ duration: 0.3 }}
          className="text-purple-800 text-5xl sm:text-6xl select-none lora-font"
        >
          {greetings[index]}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

export default Preloader;
