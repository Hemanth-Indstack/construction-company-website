import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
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
            Contact Us
          </h2>
          <p className="text-gray-600">
            Subscribe to our newsletter
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          className="flex gap-4"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <input
            type="email"
            placeholder="Email"
            className="border border-gray-300 p-3 flex-1 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />

          <button
            type="submit"
            className="bg-primary text-white px-6 rounded-md font-semibold hover:scale-105 transition"
          >
            Submit
          </button>
        </motion.form>

      </div>
    </section>
  );
}
