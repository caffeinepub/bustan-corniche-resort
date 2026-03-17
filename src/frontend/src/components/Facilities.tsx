import {
  Building,
  ChefHat,
  Coffee,
  Droplets,
  PartyPopper,
  Sun,
  Users,
  Utensils,
  Waves,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const facilities = [
  {
    icon: Waves,
    title: "Adult Swimming Pool",
    desc: "Expansive swimming pool with pristine blue waters and sun loungers for a refreshing dip.",
  },
  {
    icon: Waves,
    title: "Children's Pool",
    desc: "Shallow, safe pool designed especially for younger guests with fun water features.",
  },
  {
    icon: Utensils,
    title: "Dining Area",
    desc: "Elegant dining hall with 100-seat capacity serving authentic Kerala and multi-cuisine dishes.",
  },
  {
    icon: PartyPopper,
    title: "Party Hall (Upstairs)",
    desc: "Luxurious indoor party hall for up to 200 members — ideal for intimate celebrations.",
  },
  {
    icon: Building,
    title: "Front Function Area",
    desc: "Grand open-air function space for up to 500 members — perfect for weddings and large events.",
  },
  {
    icon: Sun,
    title: "Solar Power",
    desc: "Eco-friendly green energy through solar power — sustainable luxury at its finest.",
  },
  {
    icon: Droplets,
    title: "Hot Water",
    desc: "24/7 hot water supply throughout all rooms and bathrooms.",
  },
  {
    icon: Coffee,
    title: "Tea/Coffee Maker",
    desc: "In-room tea and coffee making facilities for your morning ritual.",
  },
  {
    icon: ChefHat,
    title: "Kitchenettes",
    desc: "Every room features a private kitchenette for preparing light meals.",
  },
  {
    icon: Users,
    title: "Event Services",
    desc: "Dedicated event planning team to make your special occasions truly memorable.",
  },
];

export default function Facilities() {
  return (
    <section
      id="facilities"
      className="py-24"
      style={{ backgroundColor: "var(--navy-deep)" }}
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
            Amenities & Services
          </p>
          <h2
            className="font-playfair text-4xl lg:text-5xl font-bold uppercase tracking-wider mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            World-Class Facilities
          </h2>
          <div
            className="w-16 h-px mx-auto"
            style={{ backgroundColor: "var(--gold-primary)" }}
          />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {facilities.map((f, idx) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              data-ocid={`facilities.item.${idx + 1}`}
              className="flex flex-col items-center text-center p-5 rounded-xl border group hover:border-gold transition-all duration-300"
              style={{
                backgroundColor: "var(--navy-card)",
                borderColor: "var(--border-subtle)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--gold-primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border-subtle)";
              }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-all duration-300"
                style={{
                  backgroundColor: "rgba(201,162,75,0.12)",
                  border: "1px solid rgba(201,162,75,0.3)",
                }}
              >
                <f.icon
                  className="w-5 h-5"
                  style={{ color: "var(--gold-primary)" }}
                />
              </div>
              <h3
                className="font-playfair font-semibold text-sm mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                {f.title}
              </h3>
              <p
                className="font-montserrat text-xs leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl border"
          style={{
            backgroundColor: "var(--navy-card)",
            borderColor: "var(--border-subtle)",
          }}
        >
          {[
            { value: "500+", label: "Outdoor Event Capacity" },
            { value: "200", label: "Indoor Party Hall" },
            { value: "100", label: "Dining Seats" },
            { value: "4", label: "Luxury Rooms" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p
                className="font-playfair text-4xl font-bold"
                style={{ color: "var(--gold-primary)" }}
              >
                {stat.value}
              </p>
              <p
                className="font-montserrat text-xs uppercase tracking-wider mt-1"
                style={{ color: "var(--text-muted)" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
