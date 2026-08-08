"use client";

import { motion } from "framer-motion";
import { ArrowRight, Activity, ShieldCheck, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-slate-50 border-b border-slate-100">
      <div className="container-custom py-20 lg:py-28">

        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >

            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 mb-6">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Enterprise Network Intelligence
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[60px] leading-[1.05] font-bold tracking-tight text-slate-950">
              Build a faster,
              <span className="block text-blue-600">
                smarter network.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Gain complete visibility into your digital infrastructure,
              improve performance, and deliver better experiences for
              every customer.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <a href="#services" className="btn-primary">
                Explore Solutions
                <ArrowRight size={18} />
              </a>

              <a href="#features" className="btn-secondary">
                Learn More
              </a>
            </div>

            <div className="flex flex-wrap gap-7 mt-9 text-sm text-slate-500">

              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-blue-600" />
                Enterprise Security
              </div>

              <div className="flex items-center gap-2">
                <Activity size={18} className="text-blue-600" />
                Real-time Analytics
              </div>

              <div className="flex items-center gap-2">
                <Zap size={18} className="text-blue-600" />
                AI Powered
              </div>

            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl">

              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-sm text-slate-500">
                    Network Overview
                  </p>
                  <h3 className="text-xl font-bold text-slate-900">
                    Infrastructure Health
                  </h3>
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  Healthy
                </span>
              </div>

              <div className="rounded-2xl bg-slate-950 p-6 text-white">

                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-slate-400">
                      Performance Score
                    </p>
                    <p className="text-5xl font-bold mt-2">
                      98.7
                    </p>
                  </div>

                  <span className="text-sm text-green-400">
                    +12.4%
                  </span>
                </div>

                <div className="h-2 bg-slate-700 rounded-full mt-8">
                  <div className="h-2 w-[94%] bg-blue-500 rounded-full" />
                </div>

                <div className="grid grid-cols-2 gap-3 mt-6">

                  <div className="rounded-xl bg-white/5 p-4">
                    <p className="text-xs text-slate-400">
                      Uptime
                    </p>
                    <p className="text-2xl font-bold mt-1">
                      99.99%
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/5 p-4">
                    <p className="text-xs text-slate-400">
                      Response
                    </p>
                    <p className="text-2xl font-bold mt-1">
                      24ms
                    </p>
                  </div>

                </div>

              </div>

              <div className="grid grid-cols-3 gap-3 mt-4">

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">
                    Clients
                  </p>
                  <p className="text-xl font-bold mt-1">
                    500+
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">
                    Countries
                  </p>
                  <p className="text-xl font-bold mt-1">
                    150+
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">
                    Support
                  </p>
                  <p className="text-xl font-bold mt-1">
                    24/7
                  </p>
                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}