import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative bg-primary min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background Shape */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="absolute left-0 top-0 w-full h-full bg-primary"
      />

      {/* Image */}
      <motion.img
        src="https://images01.nicepagecdn.com/c461c07a441a5d220e8feb1a/ab5bd62ecc8f5744aa271798/rrer.jpg"
        className="absolute right-10 top-24 w-[50%] rounded-xl shadow-xl hidden lg:block"
        initial={{ opacity: 0, x: 120 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 text-white"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <div className="bg-[#2f3e4e] p-10 rounded-xl max-w-lg shadow-lg">
          <h1 className="text-5xl font-bold mb-4">
            Construction Co
          </h1>

          <p className="mb-6 leading-relaxed">
            Egestas purus viverra accumsan in nisl nisi. Enim nec dui nunc mattis enim ut.
          </p>

          <button className="bg-white text-black px-6 py-3 rounded-md font-semibold hover:scale-105 transition">
            Read More
          </button>
        </div>
      </motion.div>
    </section>
  );
}
