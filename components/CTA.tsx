import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-20 bg-slate-950">

      <div className="container-custom">

        <div className="rounded-3xl bg-blue-600 px-7 py-14 lg:px-16 text-center">

          <p className="text-sm font-semibold uppercase tracking-widest text-blue-100">
            Get started
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
            Ready to transform your network?
          </h2>

          <p className="max-w-2xl mx-auto text-blue-100 leading-7 mt-5">
            See how better visibility and intelligent automation can
            improve your digital infrastructure.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 mt-8 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition"
          >
            Get Started Today
            <ArrowRight size={18} />
          </a>

        </div>

      </div>
    </section>
  );
}