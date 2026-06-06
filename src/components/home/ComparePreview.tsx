"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ComparePreview() {
  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Compare Universities
              <span className="block text-blue-400">Side by Side</span>
            </h2>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Make informed decisions by comparing placement rates, rankings,
              fees, campus facilities, and alumni networks across institutions.
              Our comprehensive comparison tool helps you find the perfect fit.
            </p>

            {/* CTA Button */}
            <motion.div whileHover={{ x: 4 }}>
              <Link
                href="/compare"
                className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-all duration-300 text-white"
              >
                Start Comparing →
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-slate-900 rounded-2xl p-6 border border-slate-800"
          >
            {/* Table Preview */}
            <div className="space-y-4">
              {/* Header */}
              <div className="grid grid-cols-3 gap-4 pb-4 border-b border-slate-700">
                <div className="text-sm font-semibold text-slate-400">
                  Criteria
                </div>
                <div className="text-sm font-semibold text-slate-300">
                  IIT Bombay
                </div>
                <div className="text-sm font-semibold text-slate-300">
                  BITS Pilani
                </div>
              </div>

              {/* Rows */}
              {[
                {
                  label: "Ranking",
                  col1: "#1 in India",
                  col2: "#4 in India",
                },
                { label: "Placement", col1: "98.5%", col2: "97%" },
                { label: "Avg Package", col1: "₹25 LPA", col2: "₹23.5 LPA" },
                { label: "Students", col1: "~1,200", col2: "~1,100" },
              ].map((row, idx) => (
                <div key={idx} className="grid grid-cols-3 gap-4 py-3">
                  <div className="text-sm text-slate-400">{row.label}</div>
                  <div className="text-sm text-white font-medium">
                    {row.col1}
                  </div>
                  <div className="text-sm text-white font-medium">
                    {row.col2}
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Text */}
            <p className="text-xs text-slate-500 mt-6 pt-4 border-t border-slate-700">
              ✨ Compare up to 3 universities at once
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
