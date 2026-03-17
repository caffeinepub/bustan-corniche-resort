import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Rooms", href: "#rooms" },
  { label: "Facilities", href: "#facilities" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#booking" },
  { label: "Dining", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(7,22,41,0.97)" : "rgba(7,22,41,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: scrolled
          ? "1px solid var(--border-subtle)"
          : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.4)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#home"
            data-ocid="nav.home.link"
            className="flex flex-col leading-tight group"
          >
            <span
              className="font-playfair font-bold text-lg lg:text-xl tracking-widest uppercase transition-all"
              style={{ color: "var(--gold-primary)" }}
            >
              BUSTAN CORNICHE
            </span>
            <span
              className="font-montserrat text-xs tracking-widest uppercase"
              style={{ color: "var(--text-muted)" }}
            >
              Sea View Resort
            </span>
          </a>

          {/* Desktop nav */}
          <nav
            className="hidden lg:flex items-center space-x-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link, i) => (
              <span key={link.href} className="flex items-center">
                {i > 0 && (
                  <span
                    className="w-px h-3 mx-2"
                    style={{ backgroundColor: "var(--border-subtle)" }}
                  />
                )}
                <a
                  href={link.href}
                  data-ocid={`nav.${link.label.toLowerCase()}.link`}
                  className="font-montserrat text-xs tracking-widest uppercase px-2 py-1 transition-colors hover:text-gold"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--gold-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-muted)";
                  }}
                >
                  {link.label}
                </a>
              </span>
            ))}
          </nav>

          {/* Book Now CTA */}
          <div className="flex items-center gap-3">
            <a
              href="#booking"
              data-ocid="nav.book_now.button"
              className="hidden sm:inline-flex items-center px-5 py-2 rounded font-montserrat text-xs font-bold uppercase tracking-widest transition-all hover:brightness-110"
              style={{
                backgroundColor: "var(--gold-primary)",
                color: "var(--navy-deep)",
              }}
            >
              Book Now
            </a>
            {/* Mobile menu toggle */}
            <button
              type="button"
              className="lg:hidden p-2 rounded"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              data-ocid="nav.mobile_menu.button"
              style={{ color: "var(--text-primary)" }}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t"
            style={{
              backgroundColor: "rgba(7,22,41,0.98)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <nav className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
                  className="block font-montserrat text-xs tracking-widest uppercase py-3 border-b transition-colors"
                  style={{
                    color: "var(--text-muted)",
                    borderColor: "var(--border-subtle)",
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#booking"
                data-ocid="nav.mobile.book_now.button"
                className="block mt-3 text-center px-5 py-3 rounded font-montserrat text-xs font-bold uppercase tracking-widest"
                style={{
                  backgroundColor: "var(--gold-primary)",
                  color: "var(--navy-deep)",
                }}
              >
                Book Now
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
