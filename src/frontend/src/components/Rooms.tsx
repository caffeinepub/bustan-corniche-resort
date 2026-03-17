import {
  CheckCircle,
  ChefHat,
  Coffee,
  Droplets,
  Eye,
  Waves,
  Wifi,
  Wind,
} from "lucide-react";
import { motion } from "motion/react";

const rooms = [
  {
    id: "deluxe-1",
    name: "Deluxe A/C Room",
    subtitle: "Garden View",
    image: "/assets/generated/room-deluxe.dim_800x600.jpg",
    count: 2,
    description:
      "Spacious and elegantly furnished air-conditioned room with modern amenities, an attached private bathroom, and a cozy kitchenette — perfect for couples and families.",
    amenities: [
      { icon: Wind, label: "Air Conditioned" },
      { icon: Droplets, label: "Hot Water" },
      { icon: Coffee, label: "Tea/Coffee Maker" },
      { icon: ChefHat, label: "Kitchenette" },
      { icon: Wifi, label: "Free Wi-Fi" },
      { icon: CheckCircle, label: "Attached Bathroom" },
    ],
    price: "Contact for Pricing",
    tag: null,
  },
  {
    id: "seaview-1",
    name: "Sea View Deluxe A/C Room",
    subtitle: "Panoramic Sea View",
    image: "/assets/generated/room-seaview.dim_800x600.jpg",
    count: 2,
    description:
      "Wake up to breathtaking Arabian Sea views from your private room. Premium furnishings, a kitchenette, attached bathroom, and all luxury amenities for an unforgettable coastal stay.",
    amenities: [
      { icon: Eye, label: "Sea View" },
      { icon: Wind, label: "Air Conditioned" },
      { icon: Droplets, label: "Hot Water" },
      { icon: Coffee, label: "Tea/Coffee Maker" },
      { icon: ChefHat, label: "Kitchenette" },
      { icon: Waves, label: "Pool Access" },
    ],
    price: "Contact for Pricing",
    tag: "Best Seller",
  },
];

export default function Rooms() {
  return (
    <section
      id="rooms"
      className="py-24"
      style={{ backgroundColor: "var(--navy-mid)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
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
            Luxury Accommodations
          </p>
          <h2
            className="font-playfair text-4xl lg:text-5xl font-bold uppercase tracking-wider mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            Our Luxurious Rooms
          </h2>
          <div
            className="w-16 h-px mx-auto"
            style={{ backgroundColor: "var(--gold-primary)" }}
          />
          <p
            className="font-montserrat text-sm mt-6 max-w-2xl mx-auto"
            style={{ color: "var(--text-muted)" }}
          >
            Choose from our 4 beautifully appointed rooms — all featuring
            attached bathrooms, kitchenettes, air conditioning, hot water, and
            tea/coffee makers.
          </p>
        </motion.div>

        {/* Room cards — 2 room types shown with counts */}
        <div className="grid md:grid-cols-2 gap-8">
          {rooms.map((room, idx) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              data-ocid={`rooms.item.${idx + 1}`}
              className="rounded-xl overflow-hidden border group"
              style={{
                backgroundColor: "var(--navy-card)",
                borderColor: "var(--border-subtle)",
              }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(7,22,41,0.7) 0%, transparent 60%)",
                  }}
                />
                {room.tag && (
                  <span
                    className="absolute top-4 right-4 font-montserrat text-xs font-bold uppercase tracking-widest px-3 py-1 rounded"
                    style={{
                      backgroundColor: "var(--gold-primary)",
                      color: "var(--navy-deep)",
                    }}
                  >
                    {room.tag}
                  </span>
                )}
                <div className="absolute bottom-4 left-4">
                  <span
                    className="font-montserrat text-xs uppercase tracking-wider px-2 py-1 rounded"
                    style={{
                      backgroundColor: "rgba(7,22,41,0.7)",
                      color: "var(--gold-light)",
                    }}
                  >
                    {room.count} Rooms Available
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p
                  className="font-montserrat text-xs tracking-widest uppercase mb-1"
                  style={{ color: "var(--gold-primary)" }}
                >
                  {room.subtitle}
                </p>
                <h3
                  className="font-playfair text-2xl font-bold mb-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  {room.name}
                </h3>
                <p
                  className="font-montserrat text-sm leading-relaxed mb-5"
                  style={{ color: "var(--text-muted)" }}
                >
                  {room.description}
                </p>

                {/* Amenities */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {room.amenities.map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-2">
                      <Icon
                        className="w-3.5 h-3.5 flex-shrink-0"
                        style={{ color: "var(--gold-primary)" }}
                      />
                      <span
                        className="font-montserrat text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  className="flex items-center justify-between pt-4 border-t"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <span
                    className="font-playfair italic"
                    style={{ color: "var(--gold-light)" }}
                  >
                    {room.price}
                  </span>
                  <a
                    href="#booking"
                    data-ocid={`rooms.book.button.${idx + 1}`}
                    className="font-montserrat text-xs font-bold uppercase tracking-widest px-4 py-2 rounded border transition-all hover:bg-gold hover:text-navy-deep"
                    style={{
                      borderColor: "var(--gold-primary)",
                      color: "var(--gold-primary)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        "var(--gold-primary)";
                      e.currentTarget.style.color = "var(--navy-deep)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "var(--gold-primary)";
                    }}
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Room highlights row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: "4 Rooms Total", sub: "2 Deluxe + 2 Sea View" },
            { label: "All A/C Rooms", sub: "Climate controlled comfort" },
            { label: "Private Bathrooms", sub: "Attached to every room" },
            { label: "Pool Access", sub: "Adult & Children's pools" },
          ].map((item) => (
            <div
              key={item.label}
              className="text-center p-4 rounded-lg border"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "rgba(14,42,74,0.5)",
              }}
            >
              <p
                className="font-playfair font-bold"
                style={{ color: "var(--gold-primary)" }}
              >
                {item.label}
              </p>
              <p
                className="font-montserrat text-xs mt-1"
                style={{ color: "var(--text-muted)" }}
              >
                {item.sub}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
