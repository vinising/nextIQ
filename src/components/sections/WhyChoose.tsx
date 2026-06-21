import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChoose } from "@/lib/content";

export function WhyChoose() {
  return (
    <section id="why-us" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why NextIQ"
          title="Why Choose NextIQ Interiors"
          description="We combine the creativity of a design studio with the discipline of a turnkey execution company."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item, i) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-beige-dark bg-gradient-to-br from-white to-beige/30 p-6 transition-all hover:border-gold/40 hover:shadow-lg"
            >
              <span className="font-serif text-3xl font-light text-gold/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-serif text-xl font-semibold">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-grey">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-grey">
            Ready to experience the difference?{" "}
            <a href="/contact" className="font-semibold text-gold hover:underline">
              Request a free consultation →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
