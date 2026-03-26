import ethicalHacking from "../../assets/ethical.png";
import { motion } from "framer-motion";
import { FaUserSecret } from "react-icons/fa";
import { MdPhishing } from "react-icons/md";
import { GiPadlock } from "react-icons/gi";

function EthicalHacking() {

  const skills = [
    { name: "Phishing", level: 80, icon: <MdPhishing className="text-red-500" /> },
    { name: "Social Engineering", level: 85, icon: <FaUserSecret className="text-gray-700" /> },
    { name: "Password Cracking", level: 75, icon: <GiPadlock className="text-yellow-500" /> },
  ];

  return (
    <motion.div
      className="bg-white rounded-2xl lg:mt-20 lg:mb-30 mt-20 mb-30"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >

      {/* Image */}
      <div className="overflow-hidden">
        <motion.img
          src={ethicalHacking}
          alt="ethicalHacking"
          className="w-full h-78 sm:h-56 lg:w-170 lg:ml-100 lg:h-98"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7 }}
          whileHover={{ scale: 1.05 }}
        />
      </div>

      {/* Content */}
      <div className="p-6 sm:p-7 md:p-8">

        <motion.h3
          className="text-xl sm:text-2xl lg:ml-130 font-bold mb-3 text-gray-800"
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Ethical Hacking
        </motion.h3>

        <motion.p
          className="text-gray-600 text-sm lg:w-180 lg:ml-90 sm:text-base mb-5 leading-relaxed"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Simulating cyber attacks to identify and fix vulnerabilities in systems.
        </motion.p>

        {/* Skills */}
        <div className="space-y-4 lg:w-96 lg:ml-120">
          {skills.map((skill, index) => (
            <div key={index}>
              
              <div className="flex justify-between items-center mb-1 text-sm font-medium text-gray-700">
                <span className="flex items-center gap-2">
                  {skill.icon}
                  {skill.name}
                </span>
                <span>{skill.level}%</span>
              </div>

              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <motion.div
                  className="h-2 bg-blue-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                />
              </div>

            </div>
          ))}
        </div>

      </div>
    </motion.div>
  );
}

export default EthicalHacking;