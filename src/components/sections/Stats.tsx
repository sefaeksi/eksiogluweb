import { STATS } from "@/lib/constants";

export default function Stats() {
  return (
    <section className="bg-cream border-b border-gray-mid">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="py-12 px-8 text-center border-r border-gray-mid last:border-r-0"
              style={{ borderRight: i < STATS.length - 1 ? "1px solid var(--gray-mid)" : "none" }}
            >
              <p
                className="font-display font-bold text-navy mb-2"
                style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)", lineHeight: 1 }}
              >
                {stat.value}
              </p>
              <p className="text-xs font-body tracking-widest uppercase text-gray-text">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
