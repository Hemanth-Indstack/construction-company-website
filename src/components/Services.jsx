import { motion } from "framer-motion";

const services = [
  "Plans and Projects",
  "Conceptual Architecture",
  "Apartment Buildings",
  "Skyscrapers Buildings",
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-gray-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <motion.h2
          className="text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Our Services
        </motion.h2>

        {/* Cards */}
        <motion.div
          className="grid md:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
        >
          {services.map((s, i) => (
            <motion.div
              key={i}
              className="p-8 bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-xl font-bold mb-3">
                {s}
              </h4>

              <p className="text-gray-600 mb-4">
                Lorem ipsum dolor sit amet consectetur.
              </p>

              <a className="text-primary font-semibold inline-block">
                Learn More →
              </a>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
