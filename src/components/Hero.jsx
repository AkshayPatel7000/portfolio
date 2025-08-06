import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const Hero = ({ data }) => {
  return (
    <section className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 pt-20 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-8" // Add bottom margin for mobile spacing
        >
          <motion.img
            src={data.profileImage}
            alt={data.name}
            className="mx-auto mb-8 h-40 w-40 rounded-full shadow-2xl"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
          />

          <motion.h1
            className="mb-4 text-5xl font-bold text-gray-900 md:text-7xl dark:text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {data.name}
          </motion.h1>

          <motion.p
            className="text-primary-600 dark:text-primary-400 mb-8 text-2xl font-medium md:text-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {data.title}
          </motion.p>

          <motion.p
            className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            {data.summary}
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="bg-primary-600 hover:bg-primary-700 rounded-full px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            Get In Touch
          </motion.button>
        </motion.div>

        {/* ChevronDown icon with responsive positioning */}
        <motion.div
          className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 transform sm:block md:bottom-10" // Hide on very small screens, show on sm and up
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="h-8 w-8 text-gray-400" />
        </motion.div>

        {/* Alternative: Show a smaller chevron on mobile with different positioning */}
        <motion.div
          className="mt-8 block sm:hidden" // Show only on small screens
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="mx-auto h-6 w-6 text-gray-400" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
