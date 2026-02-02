

import { motion } from "framer-motion";
import DrImage from "../assets/Dr. Maya Reynolds.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-[#F5F7F6] pt-32 pb-20 px-6"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* 1️⃣ SEO Optimized H1 */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Licensed Anxiety & Trauma Therapist in Santa Monica
          </h1>

          {/* 2️⃣ Calm, "You"-focused Sub-headline */}
          <p className="mt-6 text-gray-600 text-lg md:text-xl max-w-md">
            You deserve a safe, supportive space to feel calmer and more grounded. 
            In Santa Monica, I help adults navigate anxiety, trauma, and burnout 
            with therapy designed around your unique needs.
          </p>

          {/* 3️⃣ Primary CTA (Low-pressure) */}
          <a
            href="#contact"
            className="mt-8 inline-block px-8 py-3 bg-teal-600 text-white rounded-full font-medium hover:bg-teal-700 transition-colors"
          >
            Schedule a Free Consult
          </a>
        </motion.div>

        {/* Image */}
        <motion.img
          src={DrImage}
          alt="Dr. Maya Reynolds"
          className="w-[320px] h-[420px] md:w-[380px] md:h-[480px] object-cover rounded-3xl shadow-lg mx-auto"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </section>
  );
}
