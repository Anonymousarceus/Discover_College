"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "2500+", description: "Colleges", icon: "🎓" },
  { label: "98%", description: "Placement Insights Accuracy", icon: "📊" },
  { label: "50K+", description: "Students", icon: "👥" },
  { label: "1200+", description: "Verified Reviews", icon: "⭐" },
];

const containerVariants: any = {
  hidden: { opacity: 0 },

  visible: {
    opacity: 1,

    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: any = {
  hidden: {
    opacity: 0,
    y: 20,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.6,
    },
  },
};

export default function StatsSection() {
  return (
    <section className="bg-[#f8f8f8] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 group"
              whileHover={{ y: -4 }}
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div className="text-4xl font-bold text-black mb-2">
                {stat.label}
              </div>
              <p className="text-slate-600 font-medium">{stat.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
