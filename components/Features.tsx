"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Globe,
  Cpu,
  CheckCircle2,
  Check,
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Advanced monitoring and threat detection designed to protect your critical infrastructure.",
  },
  {
    icon: Globe,
    title: "Global Visibility",
    description:
      "Monitor network performance across locations, applications, and cloud environments.",
  },
  {
    icon: Cpu,
    title: "AI-Powered Insights",
    description:
      "Turn complex infrastructure data into simple, actionable recommendations.",
  },
  {
    icon: CheckCircle2,
    title: "Reliable Performance",
    description:
      "Improve uptime and resolve issues before they impact your customers.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-slate-50">

      <div className="container-custom">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Why us
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold text-slate-950 mt-3">
              Built for modern enterprise teams.
            </h2>

            <p className="text-lg text-slate-500 leading-8 mt-5">
              Simplify complex infrastructure with a single platform
              designed for visibility, performance and reliability.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Real-time infrastructure visibility",
                "Intelligent performance analytics",
                "Enterprise-grade security",
                "Scalable cloud architecture",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
                    <Check size={14} className="text-blue-600" />
                  </div>

                  <span className="font-medium text-slate-700">
                    {item}
                  </span>
                </div>
              ))}

            </div>

          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">

            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
                >

                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                    <Icon size={21} className="text-blue-600" />
                  </div>

                  <h3 className="font-bold text-lg mt-5">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-slate-500 leading-6 mt-2">
                    {feature.description}
                  </p>

                </motion.div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}