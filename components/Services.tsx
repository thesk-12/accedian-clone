"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Cloud,
  ShieldCheck,
  BarChart3,
  Network,
  Cpu,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    title: "Network Monitoring",
    description:
      "Get real-time visibility into network health and performance.",
    icon: Activity,
  },
  {
    title: "Cloud Optimization",
    description:
      "Optimize workloads across your multi-cloud environment.",
    icon: Cloud,
  },
  {
    title: "Cyber Security",
    description:
      "Protect critical infrastructure with intelligent security.",
    icon: ShieldCheck,
  },
  {
    title: "Performance Analytics",
    description:
      "Turn infrastructure data into actionable business insights.",
    icon: BarChart3,
  },
  {
    title: "Infrastructure Management",
    description:
      "Manage your entire digital infrastructure from one place.",
    icon: Network,
  },
  {
    title: "Intelligent Automation",
    description:
      "Automate repetitive operations and improve productivity.",
    icon: Cpu,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">

      <div className="container-custom">

        <div className="max-w-2xl mb-14">

          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Solutions
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 mt-3">
            Everything you need to manage your network.
          </h2>

          <p className="text-lg text-slate-500 mt-5 leading-8">
            Powerful tools designed to give enterprise teams visibility,
            control, and confidence.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
                viewport={{ once: true }}
                className="group rounded-2xl border border-slate-200 bg-white p-7 hover:border-blue-200 hover:shadow-lg transition-all duration-300"
              >

                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Icon size={22} className="text-blue-600" />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mt-6">
                  {service.title}
                </h3>

                <p className="text-slate-500 leading-7 mt-3">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition">
                  Learn more
                  <ArrowUpRight size={16} />
                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}