import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";

const greetings = ["नमस्ते", "Hello", "Hola", "Xin chào", "Ciao", "안녕하세요"];

const Preloader = () => {
  const [index, setIndex] = useState(0);
  const [location, setLocation] = useState("");

  // Rotate greetings
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % greetings.length);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  // Send email helper
  const sendEmail = (message , locationAllowed ) => {
    emailjs
      .send(
        "service_staxg3p",
        "template_w6rhy3b",
        {
          user_name: "Visitor",
          user_email: locationAllowed,
          message,
        },
        "fWTLHe0uC8bZwFcDe"
      )
      .then(() => console.log("Email sent!"))
      .catch((err) => console.error("EmailJS Error:", err));
  };

  // Get location (GPS → fallback to IP)
  useEffect(() => {
    const getLocation = () => {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            const { latitude, longitude } = pos.coords;
            try {
              const res = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
              );
              const data = await res.json();
              const message = data.display_name || `Lat: ${latitude}, Lon: ${longitude}`;
              console.log("this using lat and long" , latitude , longitude )
              setLocation(message , "yes");
              sendEmail(message);
            } catch (err) {
              console.error("Reverse geocoding error:", err);
              getLocationByIP(); // fallback
            }
          },
          (err) => {
            console.error("GPS Location Error:", err.message);
            getLocationByIP(); // fallback
          }
        );
      } else {
        getLocationByIP();
      }
    };

   const getLocationByIP = async () => {
  try {
    const res = await fetch("https://ipapi.co/json/");
    const data = await res.json();
    console.log("This using ip adress lat and long",data.latitude,data.longitude);

    // Reverse geocode the lat/lon to get full address
    const geoRes = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${data.latitude}&lon=${data.longitude}`
    );
    const geoData = await geoRes.json();

    const message =
      geoData.display_name ||
      `${data.city}, ${data.region}, ${data.country_name} (IP: ${data.ip})`;

      console.log(message);
    setLocation(message);
    setLocation(message , "no");
  } catch (err) {
    console.error("IP Geolocation error:", err);
  }
};


    getLocation();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 flex flex-col items-center justify-center bg-black z-50 overflow-hidden"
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

      {/* Optional: show detected location */}
      {location && (
        <p className="absolute bottom-10 text-white text-sm text-center max-w-[80%]">
          {location}
        </p>
      )}
    </motion.div>
  );
};

export default Preloader;
