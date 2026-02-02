





import { motion } from "framer-motion";
import office1 from "../assets/office1.jpeg";
import office2 from "../assets/office2.jpeg";

const imageGallery = [office1, office2];

export default function OfficeGallery() {
  return (
    <section className="py-20 px-6 bg-[#F5F7F6]">
      {/* Heading & Address */}
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Our Office</h1>
        <p className="text-gray-600 text-lg">
          123th Street 45 W, Santa Monica, CA 90401
        </p>
      </motion.div>

      {/* Images */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        {imageGallery.map((img, i) => (
          <motion.img
            key={i}
            src={img}
            alt={`Office ${i + 1}`}
            className="rounded-2xl shadow-lg cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
          />
        ))}
      </div>
    </section>
  );
}
