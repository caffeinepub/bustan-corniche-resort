import { Phone } from "lucide-react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? window.location.hostname
      : "bustancorniche.com";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      style={{
        backgroundColor: "var(--navy-deep)",
        borderTop: "1px solid var(--border-subtle)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3
              className="font-playfair text-2xl font-bold uppercase tracking-widest mb-2"
              style={{ color: "var(--gold-primary)" }}
            >
              BUSTAN CORNICHE
            </h3>
            <p
              className="font-montserrat text-xs uppercase tracking-widest mb-4"
              style={{ color: "var(--text-muted)" }}
            >
              Sea View Resort
            </p>
            <div
              className="w-12 h-px mb-4"
              style={{ backgroundColor: "var(--gold-primary)" }}
            />
            <p
              className="font-montserrat text-sm leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              Experience the magic of the Arabian Sea from Manjeshweram Beach,
              Kasargod. Luxury stays, grand celebrations, and timeless memories.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="font-montserrat text-xs font-bold uppercase tracking-widest mb-5"
              style={{ color: "var(--gold-primary)" }}
            >
              Contact
            </h4>
            <div
              className="space-y-3 font-montserrat text-sm"
              style={{ color: "var(--text-muted)" }}
            >
              <p>
                Manjeshweram Beach
                <br />
                Kasargod, Kerala 671323
              </p>
              <p>
                <a
                  href="tel:+918848418881"
                  className="hover:text-white transition-colors"
                >
                  +91 8848418881
                </a>
              </p>
              <p>
                <a
                  href="https://www.bustancorniche.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  www.bustancorniche.com
                </a>
              </p>
            </div>
          </div>

          {/* Links + Social */}
          <div>
            <h4
              className="font-montserrat text-xs font-bold uppercase tracking-widest mb-5"
              style={{ color: "var(--gold-primary)" }}
            >
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-2 mb-8">
              {[
                { label: "Home", href: "#home" },
                { label: "Rooms", href: "#rooms" },
                { label: "Facilities", href: "#facilities" },
                { label: "Events", href: "#events" },
                { label: "Book Now", href: "#booking" },
                { label: "Contact", href: "#contact" },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="font-montserrat text-sm transition-colors hover:text-white"
                  style={{ color: "var(--text-muted)" }}
                >
                  {l.label}
                </a>
              ))}
            </div>

            <h4
              className="font-montserrat text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: "var(--gold-primary)" }}
            >
              Social Media
            </h4>
            <div className="flex gap-3">
              <a
                href="https://wa.me/918848418881"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.whatsapp.button"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{
                  backgroundColor: "rgba(201,162,75,0.12)",
                  border: "1px solid rgba(201,162,75,0.3)",
                  color: "var(--gold-primary)",
                }}
                aria-label="WhatsApp"
              >
                <SiWhatsapp className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/bustancorniche"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.instagram.button"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{
                  backgroundColor: "rgba(201,162,75,0.12)",
                  border: "1px solid rgba(201,162,75,0.3)",
                  color: "var(--gold-primary)",
                }}
                aria-label="Instagram"
              >
                <SiInstagram className="w-4 h-4" />
              </a>
              <a
                href="tel:+918848418881"
                data-ocid="footer.phone.button"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{
                  backgroundColor: "rgba(201,162,75,0.12)",
                  border: "1px solid rgba(201,162,75,0.3)",
                  color: "var(--gold-primary)",
                }}
                aria-label="Call"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t" style={{ borderColor: "var(--border-subtle)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p
            className="font-montserrat text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            © {year} BUSTAN CORNICHE. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="/admin"
              data-ocid="footer.admin.link"
              className="font-montserrat text-xs hover:text-white transition-colors"
              style={{ color: "var(--text-muted)" }}
            >
              Admin Dashboard
            </a>
            <span style={{ color: "var(--border-subtle)" }}>|</span>
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-montserrat text-xs hover:text-white transition-colors"
              style={{ color: "var(--text-muted)" }}
            >
              Built with ❤️ using caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
