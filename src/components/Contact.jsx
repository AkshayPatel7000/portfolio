import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useState } from "react";

const Contact = ({ data, socialLinks }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Clear status after 3 seconds
      setTimeout(() => setSubmitStatus(null), 3000);
    }, 2000);
  };

  const getIconComponent = (iconName) => {
    const icons = {
      linkedin: Linkedin,
      github: Github,
      mail: Mail,
    };
    return icons[iconName] || ExternalLink;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="contact"
      className="overflow-hidden bg-gray-50 py-20 dark:bg-gray-800"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
            Get In Touch
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-gray-600 dark:text-gray-300">
            Let's discuss your next project or just say hello. I'm always open
            to new opportunities and collaborations.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          {/* Contact Information */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <motion.div variants={itemVariants}>
              <h3 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
                Contact Information
              </h3>
              <p className="mb-8 leading-relaxed text-gray-600 dark:text-gray-300">
                I'm always excited to work on new projects and meet fellow
                developers. Feel free to reach out through any of the following
                channels.
              </p>
            </motion.div>

            {/* Contact Details */}
            <div className="space-y-6">
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 10 }}
                className="flex items-center rounded-lg bg-white p-4 shadow-md transition-all duration-300 hover:shadow-lg dark:bg-gray-900"
              >
                <div className="bg-primary-100 dark:bg-primary-900/30 mr-4 flex h-12 w-12 items-center justify-center rounded-lg">
                  <Mail className="text-primary-600 dark:text-primary-400 h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    Email
                  </h4>
                  <a
                    href={`mailto:${data.email}`}
                    className="text-primary-600 dark:text-primary-400 hover:underline"
                  >
                    {data.email}
                  </a>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 10 }}
                className="flex items-center rounded-lg bg-white p-4 shadow-md transition-all duration-300 hover:shadow-lg dark:bg-gray-900"
              >
                <div className="bg-primary-100 dark:bg-primary-900/30 mr-4 flex h-12 w-12 items-center justify-center rounded-lg">
                  <Phone className="text-primary-600 dark:text-primary-400 h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    Phone
                  </h4>
                  <a
                    href={`tel:${data.phone}`}
                    className="text-primary-600 dark:text-primary-400 hover:underline"
                  >
                    {data.phone}
                  </a>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 10 }}
                className="flex items-center rounded-lg bg-white p-4 shadow-md transition-all duration-300 hover:shadow-lg dark:bg-gray-900"
              >
                <div className="bg-primary-100 dark:bg-primary-900/30 mr-4 flex h-12 w-12 items-center justify-center rounded-lg">
                  <MapPin className="text-primary-600 dark:text-primary-400 h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    Location
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    {data.location}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="pt-8">
              <h4 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
                Connect With Me
              </h4>
              <div className="flex space-x-4">
                {socialLinks.map((link, index) => {
                  const IconComponent = getIconComponent(link.icon);
                  return (
                    <motion.a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-primary-600 hover:bg-primary-700 flex h-12 w-12 items-center justify-center rounded-lg text-white shadow-lg transition-all duration-300 hover:shadow-xl"
                    >
                      <IconComponent className="h-5 w-5" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-xl bg-white p-8 shadow-lg dark:bg-gray-900"
          >
            <h3 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
              Send Message
            </h3>

            {/* Status Message */}
            {submitStatus && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-6 flex items-center rounded-lg p-4 ${
                  submitStatus === "success"
                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                    : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                }`}
              >
                {submitStatus === "success" ? (
                  <CheckCircle className="mr-2 h-5 w-5" />
                ) : (
                  <AlertCircle className="mr-2 h-5 w-5" />
                )}
                {submitStatus === "success"
                  ? "Message sent successfully! I'll get back to you soon."
                  : "Failed to send message. Please try again."}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="focus:ring-primary-500 w-full rounded-lg border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-transparent focus:ring-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                    placeholder="Your full name"
                  />
                </motion.div>

                <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="focus:ring-primary-500 w-full rounded-lg border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-transparent focus:ring-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                    placeholder="your.email@example.com"
                  />
                </motion.div>
              </div>

              <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="focus:ring-primary-500 w-full rounded-lg border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-transparent focus:ring-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                  placeholder="What's this about?"
                />
              </motion.div>

              <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="focus:ring-primary-500 w-full resize-none rounded-lg border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-transparent focus:ring-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                  placeholder="Tell me about your project or just say hello..."
                />
              </motion.div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`flex w-full items-center justify-center rounded-lg px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 ${
                  isSubmitting
                    ? "cursor-not-allowed bg-gray-400"
                    : "bg-primary-600 hover:bg-primary-700 hover:shadow-xl"
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <div className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Sending...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </div>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Professional Summary */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="from-primary-50 mx-auto max-w-4xl rounded-xl bg-gradient-to-r to-blue-50 p-8 dark:from-gray-800 dark:to-gray-700">
            <h3 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
              Ready to Start Your Next Project?
            </h3>
            <p className="mb-6 leading-relaxed text-gray-600 dark:text-gray-300">
              With 4+ years of experience in frontend development, I specialize
              in creating modern web and mobile applications using React, React
              Native, and the latest technologies. Let's build something amazing
              together!
            </p>
            <motion.a
              href={`mailto:${data.email}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary-600 hover:bg-primary-700 inline-flex items-center rounded-lg px-8 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              <Mail className="mr-2 h-5 w-5" />
              Start a Conversation
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
