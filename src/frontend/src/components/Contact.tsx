import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";

export default function Contact() {
  return (
    <section
      id="contact"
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
            Get In Touch
          </p>
          <h2
            className="font-playfair text-4xl lg:text-5xl font-bold uppercase tracking-wider mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            Find Us
          </h2>
          <div
            className="w-16 h-px mx-auto"
            style={{ backgroundColor: "var(--gold-primary)" }}
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <h3
              className="font-playfair text-2xl font-bold"
              style={{ color: "var(--gold-primary)" }}
            >
              BUSTAN CORNICHE
            </h3>
            <p
              className="font-playfair italic"
              style={{ color: "var(--text-muted)" }}
            >
              Sea View Resort
            </p>

            {[
              {
                icon: MapPin,
                label: "Address",
                value: "Manjeshweram Beach, Kasargod, Kerala 671323",
              },
              {
                icon: Phone,
                label: "Phone",
                value: "+91 8848418881",
                href: "tel:+918848418881",
              },
              {
                icon: Globe,
                label: "Website",
                value: "www.bustancorniche.com",
                href: "https://www.bustancorniche.com",
              },
              {
                icon: Mail,
                label: "Enquiry",
                value: "Book via WhatsApp for fastest response",
                href: "https://wa.me/918848418881",
              },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    backgroundColor: "rgba(201,162,75,0.12)",
                    border: "1px solid rgba(201,162,75,0.3)",
                  }}
                >
                  <Icon
                    className="w-4 h-4"
                    style={{ color: "var(--gold-primary)" }}
                  />
                </div>
                <div>
                  <p
                    className="font-montserrat text-xs uppercase tracking-wider mb-1"
                    style={{ color: "var(--gold-primary)" }}
                  >
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-montserrat text-sm hover:underline"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {value}
                    </a>
                  ) : (
                    <p
                      className="font-montserrat text-sm"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {value}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {/* Quick action buttons */}
            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href="https://wa.me/918848418881"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.whatsapp.button"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded font-montserrat text-xs font-bold uppercase tracking-wider transition-all hover:brightness-110"
                style={{ backgroundColor: "#25D366", color: "white" }}
              >
                WhatsApp Us
              </a>
              <a
                href="https://instagram.com/bustancorniche"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.instagram.button"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded font-montserrat text-xs font-bold uppercase tracking-wider transition-all hover:brightness-110"
                style={{
                  background:
                    "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
                  color: "white",
                }}
              >
                Instagram
              </a>
              <a
                href="tel:+918848418881"
                data-ocid="contact.phone.button"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded font-montserrat text-xs font-bold uppercase tracking-wider border transition-all hover:bg-white/10"
                style={{
                  borderColor: "var(--gold-primary)",
                  color: "var(--gold-primary)",
                }}
              >
                Call Now
              </a>
            </div>
          </motion.div>

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-xl overflow-hidden border"
            style={{ borderColor: "var(--border-subtle)", minHeight: "350px" }}
          >
            <iframe
              title="Bustan Corniche Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3882.7!2d74.886!3d12.413!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDI0JzQ3LjAiTiA3NMKwNTMnMDkuNiJF!5e0!3m2!1sen!2sin!4v1699990000000"
              width="100%"
              height="100%"
              style={{
                border: 0,
                minHeight: "350px",
                filter: "invert(90%) hue-rotate(180deg)",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
