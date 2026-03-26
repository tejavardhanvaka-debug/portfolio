import { ReactTyped } from "react-typed";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import profile from "../assets/teja2.jpeg";
import resume from "../assets/general.pdf";

function Hero() {
  const navigate = useNavigate();

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = resume;
    link.download = "general.pdf";
    link.click();
  };

  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 lg:-mt-30 md:px-20 pt-3 md:pt-2 bg-gray-100">
      
      <motion.div
        className="max-w-xl text-center md:text-left"
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-gray-500 uppercase tracking-widest text-xs sm:text-sm">
          Welcome to my world
        </p>

        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 leading-tight"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Hi, I'm <span className="text-green-600">Vaka TejaVardhan</span>
        </motion.h1>

        <motion.h2
          className="text-xl sm:text-2xl md:text-3xl font-semibold mt-4 text-gray-700"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <ReactTyped
            strings={[
              "Cybersecurity Enthusiast",
              "Python Developer",
              "Web Developer",
              "Digital Forensics Investigator"
            ]}
            typeSpeed={80}
            backSpeed={50}
            loop
          />
        </motion.h2>

        <motion.p
          className="mt-6 text-gray-600 text-sm sm:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          I I build secure systems with a focus on cybersecurity
        </motion.p>

        {/* Mobile Image */}
        <div className="mt-8 md:hidden">
          <motion.img
            src={profile}
            alt="profile"
            className="w-66 mx-auto rounded-3xl shadow-lg"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            whileHover={{ scale: 1.05 }}
          />
        </div>

        {/* Buttons */}
        <div className="mt-20 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">

          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownload}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition w-full sm:w-auto"
          >
            Download CV
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/contact")}
            className="border border-green-600 text-black px-6 py-3 rounded-lg hover:bg-green-600 hover:text-white transition w-full sm:w-auto"
          >
            Contact Me
          </motion.button>

        </div>

        {/* Social Icons */}
        <motion.div
          className="flex justify-center md:justify-start gap-8 lg:mt-20 lg:ml-240 -mt-40 text-2xl sm:text-4xl text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <a href="https://www.linkedin.com/feed/" target="_blank" rel="noreferrer">
            <motion.div whileHover={{ scale: 1.3 }}>
              <FaLinkedin className="hover:text-blue-600 transition duration-300 cursor-pointer" />
            </motion.div>
          </a>

          <a href="https://github.com/tejavardhanvaka-debug" target="_blank" rel="noreferrer">
            <motion.div whileHover={{ scale: 1.3 }}>
              <FaGithub className="hover:text-black transition duration-300 cursor-pointer" />
            </motion.div>
          </a>

          <a href="#" target="_blank" rel="noreferrer">
            <motion.div whileHover={{ scale: 1.3 }}>
              <FaInstagram className="hover:text-pink-500 duration-300 cursor-pointer transition" />
            </motion.div>
          </a>
        </motion.div>
      </motion.div>

      {/* Desktop Image */}
      <div className="hidden lg:-mt-20 md:block mt-12 md:mt-0">
        <motion.img
          src={profile}
          alt="profile"
          className="w-56 lg:w-100 lg:h-100 lg:mr-10 sm:w-64 md:w-80 rounded-3xl shadow-lg"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
        />
      </div>
    </section>
  );
}

export default Hero;