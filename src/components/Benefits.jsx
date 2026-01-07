import { motion } from "framer-motion";

export default function Benefits() {
  return (
    <section
      id="benefits"
      className="py-24 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 px-6 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-4">
            Benefits of working with us
          </h2>

          <p className="mb-6">
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>

          <button className="bg-primary text-white px-6 py-3 rounded-md hover:scale-105 transition">
            Read More
          </button>
        </motion.div>

        {/* Right Card */}
        <motion.div
          className="bg-gray-100 p-8 rounded-xl shadow-md"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p>
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
