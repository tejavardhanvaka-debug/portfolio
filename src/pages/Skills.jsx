import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import networking from "../assets/networking.jpg";
import os from "../assets/os.jpg";
import programming from "../assets/programming.jpg";
import pentesting from "../assets/pentesting.jpg";
import crypto from "../assets/crypto.jpg";
import ethicalHacking from "../assets/ethical.png";
import soc from "../assets/soc.jpg";

function Skills() {
  const navigate = useNavigate();

  const skills = [
  {
    title: "Networking",
    img: networking,
    path: "/skills/networking",
  },
  {
    title: "Operating Systems",
    img: os,
    path: "/skills/os",
  },
  {
    title: "Programming & Scripting",
    img: programming,
    path: "/skills/programming",
  },
  {
    title: "Penetration Testing",
    img: pentesting,
    path: "/skills/pentesting",
  },
  {
    title: "Cryptography",
    img: crypto,
    path: "/skills/cryptography",
  },
  {
    title: "Ethical Hacking",
    img: ethicalHacking,
    path: "/skills/ethicalHacking",
  },
  {
    title: "SOC & Monitoring",
    img: soc,
    path: "/skills/soc",
  },
];

  return (
    <section className="bg-white py-16 md:py-24 px-4 sm:px-6 md:px-20">
      <div className="max-w-7xl mx-auto text-center">

        {/* Title Animation */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-800 mb-6 md:mb-10"
        >
          Technical Skills
        </motion.h2>

        {/* Description Animation */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-gray-600 leading-relaxed max-w-3xl md:max-w-5xl mx-auto mb-10 md:mb-16 text-sm sm:text-base md:text-lg"
        >
          Explore the technologies and tools I use to build modern full-stack
          applications, including frontend development, backend APIs,
          databases, and essential developer tools.
        </motion.p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              onClick={() => navigate(skill.path)}

              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}

              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}

              whileHover={{ scale: 1.07 }}

              className="group cursor-pointer relative rounded-xl shadow-lg overflow-hidden hover:shadow-2xl"
            >

              {/* Image */}
              <img
                src={skill.img}
                alt={skill.title}
                className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-90 group-hover:opacity-100 transition">

                <h3 className="text-white text-lg font-semibold text-center px-4 group-hover:underline">
                  {skill.title}
                </h3>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;