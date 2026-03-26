import os from "../../assets/os.jpg";
import { motion } from "framer-motion";
import { FaLinux, FaWindows } from "react-icons/fa";
import { MdSecurity } from "react-icons/md";
import { AiOutlineControl } from "react-icons/ai";

function OS() {

  const skills = [
    { name: "Linux", level: 90, icon: <FaLinux className="text-black" /> },
    { name: "Windows Security", level: 80, icon: <FaWindows className="text-blue-500" /> },
    { name: "File Permissions", level: 85, icon: <MdSecurity className="text-green-500" /> },
    { name: "Process Management", level: 75, icon: <AiOutlineControl className="text-orange-500" /> },
  ];

  return (
    <motion.div className="bg-white rounded-2xl lg:mt-20 lg:mb-30 mt-20 mb-30"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>

      <div className="overflow-hidden">
        <motion.img src={os} alt="Operating Systems"
          className="w-full h-78 sm:h-56 lg:w-170 lg:ml-100 lg:h-98"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7 }}
        />
      </div>

      <div className="p-6 sm:p-7 md:p-8">

        <motion.h3 className="text-xl sm:text-2xl lg:ml-130 font-bold mb-3 text-gray-800">
          Operating Systems
        </motion.h3>

        <motion.p className="text-gray-600 text-sm lg:w-180 lg:ml-90 sm:text-base mb-5 leading-relaxed">
          Understanding system internals, permissions, and process management
          across Linux and Windows environments for secure operations.
        </motion.p>

        <div className="space-y-4 lg:w-96 lg:ml-120">
          {skills.map((skill, index) => (
            <div key={index}>
              <div className="flex justify-between mb-1 text-sm font-medium text-gray-700">
                <span className="flex items-center gap-2">{skill.icon}{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full">
                <motion.div className="h-2 bg-blue-500 rounded-full"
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

export default OS;