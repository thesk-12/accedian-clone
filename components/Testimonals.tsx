"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CTO, TechNova",
    text: "The platform gives our team the visibility we need to identify issues quickly and keep our infrastructure reliable.",
  },
  {
    name: "Michael Brown",
    role: "Network Manager, CloudX",
    text: "The analytics and monitoring capabilities have completely changed how our team manages network performance.",
  },
  {
    name: "Emily Davis",
    role: "IT Director, SecureNet",
    text: "A clean, powerful solution that helps our team make better infrastructure decisions every day.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-50">

      <div className="container-custom">

        <div className="text-center max-w-2xl mx-auto mb-14">

          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Customer stories
          </p>

          <h2 className="text-4xl font-bold text-slate-950 mt-3">
            Trusted by teams worldwide.
          </h2>

        </div>

        <div className="grid lg:grid-cols-3 gap-5">

          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white border border-slate-200 rounded-2xl p-7"
            >

              <Quote className="text-blue-600 mb-5" size={25} />

              <p className="text-slate-600 leading-7">
                "{item.text}"
              </p>

              <div className="mt-7 pt-5 border-t border-slate-100">
                <p className="font-bold text-slate-900">
                  {item.name}
                </p>

                <p className="text-sm text-slate-500 mt-1">
                  {item.role}
                </p>
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}