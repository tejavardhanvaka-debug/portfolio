import ProjectCard from "../components/ProjectCard";
import humanaiimg from "../assets/human.png"
import { motion } from "framer-motion";
import deadlockImg from "../assets/deadlock.png";
import bullet from "../assets/bullet.png";


function Projects() {

  const projects = [
    {
      id: 1,
      title: "HumanChain AI Safety Incident Log API",
      description:
        "Developed a Spring Boot-based REST API to log, track, and manage AI safety incidents, promoting responsible and transparent AI practices. Implemented robust data validation, custom error handling, and in-memory database integration using Spring Data JPA and H2 for efficient testing and deployment. Containerized the application with Docker to ensure environment-independent execution and seamless CI/CD integration for scalable and reproducible deployments.",
      image: humanaiimg
    },
    {
      id: 2,
      title: "Deadlock Prediction System using GNN",
      description:
        "Built a machine learning system using Graph Neural Networks to predict deadlocks in operating systems. Modeled resource allocation graphs and trained the model to detect potential deadlocks, improving system reliability and performance.",
      image: deadlockImg,
      link: "https://github.com/tejavardhanvaka-debug/deadlock-prediction-system"
    },
    {
      id: 3,
      title: "CyberSecBulletain Cybersecurity News & Threat Intelligence Platform",
      description: "Developed and contributed to a cybersecurity-focused web platform that delivers real-time news, vulnerability alerts, and threat intelligence insights. Collaborated in a team environment to design and implement responsive UI components and ensure seamless user experience. The platform helps users stay informed about emerging cyber threats, security trends, and best practices in information security.",
      image: bullet,
      link: "https://www.cybersecbulletain.com/"
    }
  ];

  return (
    <section className="bg-white py-16 md:py-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">

        {/* Title Animation */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-800 mb-12 text-center"
        >
          My Projects
        </motion.h2>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={project.id}

              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}

              transition={{
                duration: 0.6,
                delay: index * 0.2
              }}

              whileHover={{ scale: 1.05 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;