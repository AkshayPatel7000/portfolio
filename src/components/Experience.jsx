import { motion } from "framer-motion";
import { Building, Calendar, ChevronRight, MapPin } from "lucide-react";

const Experience = ({ data }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section id="experience" className="bg-white py-20 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
            Work Experience
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-gray-600 dark:text-gray-300">
            My professional journey and key contributions in frontend
            development
          </p>
        </motion.div>

        <div className="mx-auto max-w-4xl">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            {/* Timeline line */}
            <div className="from-primary-500 to-primary-300 absolute bottom-0 left-8 top-0 hidden w-0.5 bg-gradient-to-b md:block" />

            {data.map((experience, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative mb-12 md:ml-16"
              >
                {/* Timeline dot */}
                <div className="bg-primary-600 absolute -left-20 top-6 hidden h-4 w-4 rounded-full border-4 border-white shadow-lg md:block dark:border-gray-900" />

                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="rounded-xl bg-gray-50 p-8 shadow-lg transition-all duration-300 hover:shadow-xl dark:bg-gray-800"
                >
                  <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
                        {experience.title}
                      </h3>
                      <div className="text-primary-600 dark:text-primary-400 mb-2 flex items-center font-semibold">
                        <Building className="mr-2 h-4 w-4" />
                        {experience.company}
                      </div>
                    </div>
                    <div className="flex flex-col md:items-end">
                      <span
                        className={`mb-2 inline-block rounded-full px-3 py-1 text-sm font-medium ${
                          experience.type === "Full-time"
                            ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                            : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                        }`}
                      >
                        {experience.type}
                      </span>
                    </div>
                  </div>

                  <div className="mb-6 flex flex-col gap-4 text-gray-600 md:flex-row dark:text-gray-300">
                    <div className="flex items-center">
                      <Calendar className="text-primary-600 mr-2 h-4 w-4" />
                      {experience.duration}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="text-primary-600 mr-2 h-4 w-4" />
                      {experience.location}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3 font-semibold text-gray-900 dark:text-white">
                      Key Responsibilities & Achievements:
                    </h4>
                    <ul className="space-y-2">
                      {experience.responsibilities.map(
                        (responsibility, idx) => (
                          <li
                            key={idx}
                            className="flex items-start text-gray-600 dark:text-gray-300"
                          >
                            <ChevronRight className="text-primary-600 mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                            {responsibility}
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <h3 className="mb-8 text-center text-3xl font-bold text-gray-900 dark:text-white">
              Education
            </h3>

            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="from-primary-50 rounded-xl bg-gradient-to-r to-blue-50 p-8 shadow-lg transition-all duration-300 hover:shadow-xl dark:from-gray-800 dark:to-gray-700"
            >
              <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h4 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                    Bachelor of Technology in Computer Science
                  </h4>
                  <div className="text-primary-600 dark:text-primary-400 flex items-center font-semibold">
                    <Building className="mr-2 h-4 w-4" />
                    Acropolis Technical Campus, RGPV University
                  </div>
                </div>
                <div className="mt-4 flex flex-col md:mt-0 md:items-end">
                  <div className="mb-2 flex items-center text-gray-600 dark:text-gray-300">
                    <Calendar className="text-primary-600 mr-2 h-4 w-4" />
                    Aug 2017 - Mar 2021
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <MapPin className="text-primary-600 mr-2 h-4 w-4" />
                    Indore, MP
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h5 className="mb-3 font-semibold text-gray-900 dark:text-white">
                  Extra-curricular Activities:
                </h5>
                <ul className="space-y-2">
                  <li className="flex items-start text-gray-600 dark:text-gray-300">
                    <ChevronRight className="text-primary-600 mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                    Photography Head of the college&apos;s Entrepreneurship Cell
                    (CLIX HEAD)
                  </li>
                  <li className="flex items-start text-gray-600 dark:text-gray-300">
                    <ChevronRight className="text-primary-600 mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                    Led events, campaigns, and inspired future entrepreneurs
                  </li>
                  <li className="flex items-start text-gray-600 dark:text-gray-300">
                    <ChevronRight className="text-primary-600 mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                    Active in event management and technical fests
                  </li>
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
