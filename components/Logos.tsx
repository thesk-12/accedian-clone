"use client";

import { motion } from "framer-motion";

const companies = [
  "Microsoft",
  "Google",
  "Amazon",
  "Cisco",
  "IBM",
  "Oracle",
];

export default function Logos() {
  return (
    <section className="py-14 border-b border-slate-100 bg-white">

      <div className="container-custom">

        <p className="text-center text-xs font-bold tracking-[0.2em] text-slate-400 uppercase mb-8">
          Trusted by leading enterprises
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">

          {companies.map((company, index) => (
            <motion.div
              key={company}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="h-14 flex items-center justify-center rounded-xl bg-slate-50 border border-slate-100 text-slate-500 font-semibold"
            >
              {company}
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}