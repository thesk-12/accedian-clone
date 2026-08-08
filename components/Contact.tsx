"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      setResponse(data.message);

      if (data.success) {
        setForm({
          name: "",
          email: "",
          company: "",
          message: "",
        });
      }
    } catch {
      setResponse("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-50">

      <div className="container-custom">

        <div className="max-w-3xl mx-auto text-center">

          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Get in touch
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-slate-950 mt-3">
            Let's connect.
          </h2>

          <p className="text-slate-500 mt-4">
            Tell us about your requirements and our team will get back
            to you shortly.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto mt-10 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm"
        >

          <div className="grid sm:grid-cols-2 gap-5">

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Full Name
              </label>

              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full h-12 px-4 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>

              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className="w-full h-12 px-4 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

          </div>

          <div className="mt-5">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Company
            </label>

            <input
              required
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="Company name"
              className="w-full h-12 px-4 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

          </div>

          <div className="mt-5">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Message
            </label>

            <textarea
              required
              rows={5}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="How can we help?"
              className="w-full px-4 py-3 rounded-lg border border-slate-200 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

          </div>

          <button
            disabled={loading}
            className="btn-primary w-full mt-6 disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Message"}

            {!loading && <ArrowRight size={17} />}
          </button>

          {response && (
            <div className="flex justify-center items-center gap-2 mt-5 text-sm text-green-600">
              <CheckCircle2 size={17} />
              {response}
            </div>
          )}

        </form>

      </div>
    </section>
  );
}