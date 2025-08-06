import React from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone } from "lucide-react";

const About = ({ data }) => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center border-red-200 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
              About Me
            </h2>

            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              {data.summary}
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
              >
                <MapPin className="w-5 h-5 text-primary-600 mr-3" />
                <span className="text-gray-700 dark:text-gray-300">
                  {data.location}
                </span>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
              >
                <Mail className="w-5 h-5 text-primary-600 mr-3" />
                <span className="text-gray-700 dark:text-gray-300">
                  {data.email}
                </span>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
              >
                <Phone className="w-5 h-5 text-primary-600 mr-3" />
                <span className="text-gray-700 dark:text-gray-300">
                  {data.phone}
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
