import { useState } from "react";
import profile from "../assets/teja.png";
import resume from "../assets/general.pdf";
import aws from "../assets/certificates/aws.pdf";
import ethical from "../assets/certificates/ethical.png";
import heal from "../assets/certificates/heal.pdf";
import python from "../assets/certificates/python.png";

import { FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

/* Animation Variant for Education Timeline */
const item = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

function About() {

  const [showCertifications, setShowCertifications] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = resume;
    link.download = "general.pdf";
    link.click();
  };

  const certifications = [
    {
      title: "Data Structures and Algorithm using Python",
      org: "CSE Pathshala",
      file: python
    },
    {
      title: "Ethical Hacking Essentials (EHE)",
      org: "EC-Council",
      file: ethical
    },
    {
      title: "AWS Certified Solutions Architect – Associate",
      org: "Amazon Web Services (AWS)",
      file: aws
    },
    {
      title: "Quick Heal Certified Digital Forensics Investigator",
      org: "Quick Heal Academy",
      file: heal
    }
  ];

  return (
    <div className="bg-linear-to-br from-gray-50 via-white to-blue-50 text-gray-800 min-h-screen px-5 sm:px-8 md:px-20 py-10">

      {/* Header */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-3xl lg:ml-45 sm:text-4xl md:text-6xl font-serif underline mb-10 md:mb-16 text-center md:text-left"
      >
        Teja vardhan
      </motion.h1>

      {/* About Section */}
      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16 mb-16 md:mb-24">

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="md:w-1/2 flex justify-center"
        >
          <motion.img
            whileHover={{ scale: 1.05 }}
            src={profile}
            alt="siva"
            className="w-44 sm:w-56 h-full md:w-80 lg:w-96 rounded-xl shadow-xl hover:shadow-blue-500/40 transition duration-300"
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="md:w-1/2 text-center md:text-left"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-4 md:mb-6">
            About Me...
          </h2>

          <p className="leading-relaxed text-gray-600 text-sm sm:text-base">
            Hello! I'm an enthusiastic B.Tech CSE student at LPU with
             a burning passion for cybersecurity and software development.
              I recently earned the Quick Heal Certified Digital Forensics 
              Investigator certification — my first major step into the security world.
          </p>

          <p className="leading-relaxed text-gray-600 mt-4 text-sm sm:text-base">
            My technical stack spans Python, C++, HTML/CSS, Java, and database management with MySQL. 
            I love building practical applications and contributing to the open-source community on GitHub.A quick learner, strong team worker, 
            and results-oriented builder actively seeking opportunities to grow in cybersecurity and software development.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownload}
            className="mt-6 bg-black text-white px-6 py-2.5 rounded-lg hover:bg-gray-800 transition shadow-md"
          >
            Download CV
          </motion.button>
        </motion.div>

      </div>

      {/* Education */}
      <section className="py-16">

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-center mb-14">
          Education
        </h2>

        <div className="relative max-w-5xl mx-auto">

          {/* Timeline Line */}
          <div className="absolute left-3 md:left-1/2 md:-translate-x-1/2 w-0.75 h-full bg-linear-to-b from-blue-500 via-purple-500 to-pink-500"></div>

          {/* School */}
          <motion.div
            variants={item}
            initial="hidden"
            whileInView="visible"
            className="mb-12 flex flex-col md:flex-row md:justify-between md:items-center"
          >

            <div className="ml-8 md:ml-0 md:w-5/12">
              <div className="bg-white p-5 rounded-xl shadow-lg">
                <h3 className="font-semibold text-lg">
                  SRI SAI SCHOOL 
                </h3>
                <p className="text-sm text-gray-600 mt-2">
                  Completed Secondary School Education (SSC).
                </p>
              </div>
            </div>

            <div className="absolute left-0 md:static w-5 h-5 bg-blue-500 rounded-full shadow-lg"></div>

            <div className="ml-8 md:ml-0 md:w-5/12 text-gray-500">
              2020 – 2021
            </div>

          </motion.div>

          {/* Intermediate */}
          <motion.div
            variants={item}
            initial="hidden"
            whileInView="visible"
            className="mb-12 flex flex-col md:flex-row md:justify-between md:items-center"
          >

            <div className="ml-8 md:ml-0 md:w-5/12 order-2 md:order-1 text-gray-500">
              2021 – 2023
            </div>

            <div className="absolute left-0 md:static w-5 h-5 bg-blue-500 rounded-full shadow-lg"></div>

            <div className="ml-8 md:ml-0 md:w-5/12 order-1 md:order-2">
              <div className="bg-white p-5 rounded-xl shadow-lg">
                <h3 className="font-semibold text-lg">
                  SRI CHAITANYA JUNIOR KALASALA COLLEGE
                </h3>
                <p className="text-sm text-gray-600 mt-2">
                  Completed Intermediate Education (MPC).
                </p>
              </div>
            </div>

          </motion.div>

          {/* BTech */}
          <motion.div
            variants={item}
            initial="hidden"
            whileInView="visible"
            className="flex flex-col md:flex-row md:justify-between md:items-center"
          >

            <div className="ml-8 md:ml-0 md:w-5/12">
              <div className="bg-white p-5 rounded-xl shadow-lg">
                <h3 className="font-semibold text-lg">
                  B.Tech in Computer Science Engineering
                </h3>
                <p className="text-sm text-gray-600 mt-2">
                  Currently pursuing B.Tech in Computer Science.
                </p>
              </div>
            </div>

            <div className="absolute left-0 md:static w-5 h-5 bg-blue-500 rounded-full shadow-lg"></div>

            <div className="ml-8 md:ml-0 md:w-5/12 text-gray-500">
              2023 – Present
            </div>

          </motion.div>

        </div>

      </section>

      {/* Certifications Toggle */}
      <div className="text-center mb-10">
  <button
    onClick={() => setShowCertifications(!showCertifications)}
    className="bg-black text-white px-5 sm:px-6 py-2.5 rounded-lg hover:bg-gray-800 transition text-sm sm:text-base"
  >
    {showCertifications ? "Hide Certifications" : "View Certifications"}
  </button>
</div>

{/* Certifications */}
{showCertifications && (
  <motion.div
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="mb-16 sm:mb-20 px-4"
  >
    <h3 className="text-2xl sm:text-3xl font-serif text-center mb-8 sm:mb-10">
      Certifications
    </h3>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 max-w-6xl mx-auto">
      {certifications.map((cert, index) => (
        <motion.div
          key={index}
          onClick={() => setSelectedCert(cert)}
          whileHover={{ scale: 1.05, y: -5 }}
          className="p-5 sm:p-6 rounded-2xl backdrop-blur-md bg-white/50 border border-white/20 shadow-md hover:shadow-2xl cursor-pointer transition-all duration-300"
        >
          <h4 className="font-semibold text-base sm:text-lg leading-snug">
            {cert.title}
          </h4>

          <p className="text-gray-500 text-xs sm:text-sm mt-2">
            {cert.org}
          </p>
        </motion.div>
      ))}
    </div>
  </motion.div>
)}

{/* Certificate Popup */}
{selectedCert && (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 px-3 sm:px-6"
  >

    {/* MODAL */}
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl w-full max-w-5xl h-[85vh] sm:h-[90vh] flex flex-col shadow-2xl overflow-hidden"
    >

      {/* HEADER */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b">
        <h3 className="text-sm sm:text-lg font-semibold truncate max-w-[80%]">
          {selectedCert.title}
        </h3>

        <button
          onClick={() => setSelectedCert(null)}
          className="text-xl sm:text-2xl font-bold hover:text-red-500 transition"
        >
          ✕
        </button>
      </div>

      {/* VIEWER (FIXED) */}
      <div className="flex-1 bg-black flex items-center justify-center overflow-auto p-2">

        {selectedCert.file.endsWith(".pdf") ? (
          <iframe
            src={selectedCert.file}
            title="certificate"
            className="w-full h-full rounded-lg"
          />
        ) : (
          <img
            src={selectedCert.file}
            alt="certificate"
            className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
          />
        )}

      </div>

      {/* FOOTER */}
      <div className="border-t p-3 sm:p-4 flex flex-col sm:flex-row justify-end gap-2 sm:gap-3">

        <a
          href={selectedCert.file}
          download
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-center text-sm sm:text-base"
        >
          Download
        </a>

        <button
          onClick={() => setSelectedCert(null)}
          className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 text-sm sm:text-base"
        >
          Close
        </button>

      </div>

    </motion.div>

  </motion.div>
)}

      {/* Contact */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-8 border-t pt-10 text-center sm:text-left"
      >

        <div>
          <p className="text-gray-500 text-sm">Mobile</p>
          <p className="mt-2 font-medium">
            +91 9182306877
          </p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Email</p>
          <p className="mt-2 font-medium">
            tejavardhanvaka@gmail.com
          </p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Follow</p>
          <motion.a
            whileHover={{ scale: 1.2 }}
            href="https://www.linkedin.com/feed/"
            target="_blank"
            rel="noreferrer"
            className="text-2xl mt-2 inline-block hover:text-blue-600"
          >
            <FaLinkedin />
          </motion.a>
        </div>

      </motion.div>

    </div>
  );
}

export default About;