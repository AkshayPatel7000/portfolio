import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ChevronRight } from "lucide-react";

const Projects = ({ data }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("All");

  const categories = [
    "All",
    ...new Set(
      data.flatMap((project) =>
        project.category.split(",").map((cat) => cat.trim()),
      ),
    ),
  ];
  const filteredProjects =
    filter === "All"
      ? data
      : data.filter((project) =>
          project.category
            .split(",")
            .map((cat) => cat.trim())
            .includes(filter),
        );

  return (
    <section id="projects" className="bg-gray-50 py-20 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
            Featured Projects
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-gray-600 dark:text-gray-300">
            A showcase of my recent work and personal projects
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="mb-12 flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(category)}
              className={`rounded-full px-6 py-2 font-medium transition-all duration-300 ${
                filter === category
                  ? "bg-primary-600 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:shadow-md dark:bg-gray-700 dark:text-gray-300"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl dark:bg-gray-900"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>

                <div className="p-6">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-primary-600 dark:text-primary-400 text-sm font-medium">
                      {project.category}
                    </span>
                    <ChevronRight className="group-hover:text-primary-600 h-4 w-4 text-gray-400 transition-colors" />
                  </div>

                  <h3 className="group-hover:text-primary-600 mb-3 text-xl font-bold text-gray-900 transition-colors dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mb-4 line-clamp-3 text-gray-600 dark:text-gray-300">
                    {project.description}
                  </p>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-3 py-1 text-xs text-gray-500 dark:text-gray-400">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white dark:bg-gray-900"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="h-64 w-full object-cover"
                  />
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70"
                  >
                    ×
                  </button>
                </div>

                <div className="p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="text-primary-600 dark:text-primary-400 bg-primary-100 dark:bg-primary-900/30 rounded-full px-3 py-1 text-sm font-medium">
                      {selectedProject.category}
                    </span>
                  </div>

                  <h3 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
                    {selectedProject.title}
                  </h3>

                  <p className="mb-6 text-gray-600 dark:text-gray-300">
                    {selectedProject.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="mb-3 font-semibold text-gray-900 dark:text-white">
                      Key Features:
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center text-gray-600 dark:text-gray-300"
                        >
                          <ChevronRight className="text-primary-600 mr-2 h-4 w-4" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className="mb-3 font-semibold text-gray-900 dark:text-white">
                      Technologies Used:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
