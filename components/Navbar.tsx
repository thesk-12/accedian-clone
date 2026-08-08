"use client";

import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const links = [
  { name: "Solutions", href: "#services" },
  { name: "Features", href: "#features" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="container-custom h-[72px] flex items-center justify-between">

        <a
          href="#"
          className="text-[23px] font-bold tracking-tight text-blue-600"
        >
          Accedian
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[14px] font-medium text-slate-600 hover:text-blue-600 transition"
            >
              {link.name}
            </a>
          ))}

          <a href="#contact" className="btn-primary text-sm px-5 py-2.5">
            Get Started
            <ArrowRight size={16} />
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-slate-700"
          aria-label="Toggle menu"
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="container-custom py-4">

            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-slate-700 border-b border-slate-100"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-primary w-full mt-4"
            >
              Get Started
            </a>

          </div>
        </div>
      )}
    </header>
  );
}