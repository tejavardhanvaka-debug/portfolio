import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function ProjectCard({ id, title, description, image }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition duration-300 group"
    >
      
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-44 sm:h-52 md:h-56 object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      <div className="p-4 sm:p-5 md:p-6">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 md:mb-3">
          {title}
        </h3>

        <p className="text-gray-600 text-sm sm:text-sm md:text-base mb-4 md:mb-6 leading-relaxed">
          {description}
        </p>

<button
  onClick={() => {
    if (id === 2) {
      window.open("https://github.com/tejavardhanvaka-debug/deadlock-prediction-system", "_blank");
    } else if (id === 3) {
      window.open("https://www.cybersecbulletain.com/", "_blank");
    } else {
      navigate(`/projects/${id}`);
    }
  }}
  className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition w-full sm:w-auto"
>
  View Details
</button>
      </div>
    </motion.div>
  );
}

export default ProjectCard;