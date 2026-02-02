

import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      title: "Anxiety Therapy in Santa Monica",
      desc: "Our anxiety therapy helps adults manage persistent worry and tension. Through personalized sessions, you can feel calmer, more grounded, and regain control over daily life.",
    },
    {
      title: "Trauma Counseling in Santa Monica",
      desc: "Trauma counseling supports individuals processing past experiences safely and gently. Sessions are designed to help you feel more secure, resilient, and at ease in your daily life.",
    },
    {
      title: "Burnout Counseling in Santa Monica",
      desc: "Burnout counseling assists high-achieving adults who feel overwhelmed or exhausted. Together, we create strategies to restore balance, energy, and a sustainable way of living.",
    },
  ];

  return (
    <section className="bg-white py-20 px-6" id="services">
      {/* Heading */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
          Our Services
        </h1>
        <p className="text-gray-500 text-lg">
          Explore the therapies and counseling we offer to support your mental well-being.
        </p>
      </motion.div>

      {/* Services Grid */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <motion.div
            key={i}
            className="bg-[#F5F7F6] p-6 rounded-2xl shadow hover:shadow-lg transition-shadow duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
          >
            <h3 className="text-xl font-semibold text-gray-800">{s.title}</h3>
            <p className="mt-4 text-gray-600">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
