
"use client";

import { motion } from "framer-motion";

const featuredColleges = [
  {
    id: 1,
    name: "IIT Bombay",
    location: "Mumbai, India",
    rating: 9.5,
    placement: "98%",
    specialty: "Engineering Excellence",
  },
  {
    id: 2,
    name: "Delhi University",
    location: "New Delhi, India",
    rating: 8.8,
    placement: "94%",
    specialty: "Liberal Arts & Science",
  },
  {
    id: 3,
    name: "BITS Pilani",
    location: "Rajasthan, India",
    rating: 9.2,
    placement: "97%",
    specialty: "Innovative Technology",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function FeaturedUniversities() {
  return (
    <section className="bg-[#f8f8f8] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-4">
            Top Universities
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl">
            Explore leading institutions with strong placements, rankings, and
            student outcomes.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {featuredColleges.map((college) => (
            <motion.div
              key={college.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
                {/* Card Header */}
                <div className="h-32 bg-gradient-to-br from-blue-50 to-blue-100 p-6 flex flex-col justify-end">
                  <h3 className="text-xl font-bold text-black">
                    {college.name}
                  </h3>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <p className="text-sm text-slate-600 mb-4">
                    📍 {college.location}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-[#f8f8f8] rounded-lg p-3">
                      <p className="text-xs text-slate-600 mb-1">Rating</p>
                      <p className="text-2xl font-bold text-black">
                        {college.rating}
                      </p>
                    </div>
                    <div className="bg-[#f8f8f8] rounded-lg p-3">
                      <p className="text-xs text-slate-600 mb-1">Placement</p>
                      <p className="text-2xl font-bold text-black">
                        {college.placement}
                      </p>
                    </div>
                  </div>

                  {/* Specialty */}
                  <p className="text-sm text-blue-600 font-medium mb-6">
                    {college.specialty}
                  </p>

                  {/* CTA */}
                  <button className="w-full bg-black text-white py-2.5 rounded-lg font-medium transition-all duration-300 hover:bg-slate-800 active:scale-95">
                    Learn More
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          className="flex justify-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <button className="px-8 py-3 bg-black text-white rounded-lg font-medium hover:bg-slate-800 transition-colors duration-300">
            Explore All Universities
          </button>
        </motion.div>
      </div>
    </section>
  );
}
