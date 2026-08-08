import {
  Linkedin,
  Twitter,
  Facebook,
  Youtube,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">

      <div className="container-custom py-14">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

          <div>

            <h2 className="text-2xl font-bold text-blue-600">
              Accedian
            </h2>

            <p className="text-sm text-slate-500 leading-6 mt-4 max-w-xs">
              Enterprise network intelligence for faster,
              smarter and more reliable digital infrastructure.
            </p>

            <div className="flex gap-2 mt-5">

              {[Linkedin, Twitter, Facebook, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-200 transition"
                >
                  <Icon size={16} />
                </a>
              ))}

            </div>

          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Company
            </h3>

            <div className="mt-4 space-y-3 text-sm text-slate-500">
              <p>About Us</p>
              <p>Careers</p>
              <p>Blog</p>
              <p>News</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Solutions
            </h3>

            <div className="mt-4 space-y-3 text-sm text-slate-500">
              <p>Network Monitoring</p>
              <p>Cloud Optimization</p>
              <p>Security</p>
              <p>Analytics</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Contact
            </h3>

            <div className="mt-4 space-y-3 text-sm text-slate-500">
              <p>hello@accedian-demo.com</p>
              <p>+1 123 456 7890</p>
              <p>New York, NY 10001</p>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-200 mt-12 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-sm text-slate-400">
          <p>
            © 2026 Accedian Enterprise. All rights reserved.
          </p>

          <div className="flex gap-5">
            <span>Privacy</span>
            <span>Terms</span>
          </div>
        </div>

      </div>

    </footer>
  );
}