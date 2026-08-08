export default function Stats() {
  const stats = [
    ["500+", "Enterprise clients"],
    ["150+", "Countries served"],
    ["99.99%", "Platform uptime"],
    ["24/7", "Expert support"],
  ];

  return (
    <section className="py-20 bg-white border-y border-slate-100">

      <div className="container-custom">

        <div className="grid grid-cols-2 lg:grid-cols-4">

          {stats.map(([number, label], index) => (
            <div
              key={label}
              className={`text-center px-6 py-5 ${
                index !== 0 ? "lg:border-l border-slate-200" : ""
              }`}
            >
              <div className="text-4xl font-bold text-slate-950">
                {number}
              </div>

              <p className="text-sm text-slate-500 mt-2">
                {label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}