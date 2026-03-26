// import { useParams, useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import image from "../../assets/crypto.png";

// function ProjectDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const projects = {
//     grocery: {
//       id: 1,
//       title: "HumanChain AI Safety Incident Log API",
//       description:
//         "Developed a Spring Boot-based REST API to log, track, and manage AI safety incidents, promoting responsible and transparent AI practices. Implemented robust data validation, custom error handling, and in-memory database integration using Spring Data JPA and H2 for efficient testing and deployment. Containerized the application with Docker to ensure environment-independent execution and seamless CI/CD integration for scalable and reproducible deployments.",
//       image: "ai-safety-api.png",
//       tech: "React, Node.js, Express, MongoDB, Stripe",
//       github: "#",
//     },

//     survey: {
//       title: "Online Survey Management System",
//       image: survey,
//       description:
//         "A web-based survey platform where users can create surveys, collect responses, and analyze results through an interactive dashboard.",
//       tech: "Node.js, Express, MongoDB, EJS",
//       github: "#",
//     },

//     portfolio: {
//       title: "Personal Portfolio Website",
//       image: image,
//       description:
//         "A modern, responsive developer portfolio built with React and Tailwind CSS to showcase my projects, technical skills, and development experience. The application features a clean UI, smooth animations using Framer Motion, and an interactive project gallery.",
//       tech: "React, Tailwind CSS, JavaScript, Vite, Framer Motion",
//       github: "#",
//     },
//   };

//   const project = projects[id];

//   if (!project) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <h1 className="text-2xl sm:text-3xl font-bold">Project Not Found</h1>
//       </div>
//     );
//   }

//   return (
//     <section className="bg-white py-16 md:py-24 px-6 min-h-screen">
//       <div className="max-w-5xl mx-auto">

//         {/* Back Button */}
//         <motion.button
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.5 }}
//           onClick={() => navigate(-1)}
//           className="mb-6 text-sm text-gray-600 hover:text-black"
//         >
//           ← Back to Projects
//         </motion.button>

//         {/* Title */}
//         <motion.h1
//           initial={{ opacity: 0, y: -40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-3xl md:text-4xl font-bold text-center mb-10"
//         >
//           {project.title}
//         </motion.h1>

//         {/* Image */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.7 }}
//           className="flex justify-center mb-10"
//         >
//           <motion.img
//             whileHover={{ scale: 1.05 }}
//             src={project.image}
//             alt={project.title}
//             className="rounded-xl shadow-lg max-h-100 object-contain"
//           />
//         </motion.div>

//         {/* Description */}
//         <motion.p
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-gray-600 text-base leading-relaxed mb-6 text-center md:text-left"
//         >
//           {project.description}
//         </motion.p>

//         {/* Tech Stack */}
//         <motion.p
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2, duration: 0.6 }}
//           className="mb-8 text-center md:text-left"
//         >
//           <span className="font-semibold">Tech Stack:</span> {project.tech}
//         </motion.p>

//         {/* Buttons */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3, duration: 0.6 }}
//           className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
//         >

//           <motion.a
//             whileHover={{ scale: 1.07 }}
//             whileTap={{ scale: 0.95 }}
//             href={project.github}
//             target="_blank"
//             rel="noreferrer"
//             className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition text-center"
//           >
//             View GitHub
//           </motion.a>

//           <motion.a
//             whileHover={{ scale: 1.07 }}
//             whileTap={{ scale: 0.95 }}
//             href={project.live}
//             target="_blank"
//             rel="noreferrer"
//             className="border border-black px-6 py-3 rounded-lg hover:bg-black hover:text-white transition text-center"
//           >
//             Live Demo
//           </motion.a>

//         </motion.div>

//       </div>
//     </section>
//   );
// }

// export default ProjectDetails;