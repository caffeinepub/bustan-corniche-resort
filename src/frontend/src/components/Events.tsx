import { motion } from "motion/react";

const events = [
  {
    title: "Weddings & Marriage Functions",
    image: "/assets/generated/event-wedding.dim_800x500.jpg",
    desc: "Create your dream wedding at Bustan Corniche. Our beachfront venue with grand function space for 500 and an intimate hall for 200 sets the perfect stage for your most cherished day.",
    features: [
      "Up to 500 guests outdoor",
      "200-seat indoor hall",
      "Catering & decor",
      "Mehndi ceremonies",
    ],
    tags: ["Marriage", "Mehndi", "Bride/Groom Packages"],
  },
  {
    title: "Birthday & Celebration Parties",
    image: "/assets/generated/event-birthday.dim_800x500.jpg",
    desc: "Mark your milestones in style with a private pool party, beachfront celebration, or an elegant indoor birthday bash. Customized setups for every age and every theme.",
    features: [
      "Pool party options",
      "Custom decoration",
      "Birthday catering",
      "Ear Hearing Ceremonies",
    ],
    tags: ["Birthday", "Pearce/Ear Hearing", "Family Get-togethers"],
  },
  {
    title: "Corporate Events & Meetings",
    image: "/assets/generated/event-corporate.dim_800x500.jpg",
    desc: "Productive corporate gatherings with a scenic backdrop. Our function areas with modern amenities and professional event support ensure seamless business events.",
    features: [
      "AV equipment",
      "Private meeting rooms",
      "Catering service",
      "Team activities",
    ],
    tags: ["Corporate", "Conferences", "Team Retreats"],
  },
];

export default function Events() {
  return (
    <section
      id="events"
      className="py-24"
      style={{ backgroundColor: "var(--navy-mid)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p
            className="font-montserrat text-xs tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--gold-primary)" }}
          >
            Memorable Occasions
          </p>
          <h2
            className="font-playfair text-4xl lg:text-5xl font-bold uppercase tracking-wider mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            Host Your Memorable Events
          </h2>
          <div
            className="w-16 h-px mx-auto"
            style={{ backgroundColor: "var(--gold-primary)" }}
          />
          <p
            className="font-montserrat text-sm mt-6 max-w-2xl mx-auto"
            style={{ color: "var(--text-muted)" }}
          >
            From intimate celebrations to grand functions — Bustan Corniche is
            your perfect venue partner.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {events.map((event, idx) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              data-ocid={`events.item.${idx + 1}`}
              className="rounded-xl overflow-hidden border group"
              style={{
                backgroundColor: "var(--navy-card)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(7,22,41,0.7) 0%, transparent 60%)",
                  }}
                />
              </div>
              <div className="p-6">
                <h3
                  className="font-playfair text-xl font-bold mb-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  {event.title}
                </h3>
                <p
                  className="font-montserrat text-sm leading-relaxed mb-4"
                  style={{ color: "var(--text-muted)" }}
                >
                  {event.desc}
                </p>

                <ul className="space-y-1 mb-5">
                  {event.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 font-montserrat text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <span style={{ color: "var(--gold-primary)" }}>✦</span>{" "}
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1 mb-5">
                  {event.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-montserrat text-xs px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: "rgba(201,162,75,0.12)",
                        color: "var(--gold-light)",
                        border: "1px solid rgba(201,162,75,0.3)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#booking"
                  data-ocid={`events.inquire.button.${idx + 1}`}
                  className="inline-flex items-center gap-2 font-montserrat text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded transition-all hover:brightness-110"
                  style={{
                    backgroundColor: "var(--gold-primary)",
                    color: "var(--navy-deep)",
                  }}
                >
                  Inquire Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* All event types */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p
            className="font-montserrat text-xs uppercase tracking-widest mb-4"
            style={{ color: "var(--text-muted)" }}
          >
            Also Available For
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Couples Stay",
              "Family Get-togethers",
              "Mehndi Functions",
              "Groom-to-Be",
              "Bride-to-Be",
              "Ear Hearing Ceremonies",
              "Corporate Meetings",
              "Private Gatherings",
            ].map((tag) => (
              <span
                key={tag}
                className="font-montserrat text-xs px-3 py-1.5 rounded-full border"
                style={{
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-muted)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
