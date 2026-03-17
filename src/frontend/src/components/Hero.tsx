import { ChevronDown, MapPin } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/bustan-hero.dim_1920x1080.jpg')",
        }}
      />
      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(7,22,41,0.65) 0%, rgba(7,22,41,0.45) 40%, rgba(7,22,41,0.8) 85%, rgba(7,22,41,1) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="font-montserrat text-xs tracking-[0.4em] uppercase mb-6"
          style={{ color: "var(--gold-light)" }}
        >
          ✦ &nbsp; Welcome to Paradise &nbsp; ✦
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9 }}
          className="font-playfair font-bold uppercase tracking-widest leading-none mb-4"
          style={{
            fontSize: "clamp(2.8rem, 8vw, 6rem)",
            color: "var(--gold-primary)",
            textShadow: "0 4px 30px rgba(201,162,75,0.3)",
          }}
        >
          BUSTAN
          <br />
          CORNICHE
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="w-24 h-px mx-auto mb-6"
          style={{ backgroundColor: "var(--gold-primary)" }}
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.7 }}
          className="flex items-center justify-center gap-2 mb-4"
          style={{ color: "var(--text-muted)" }}
        >
          <MapPin className="w-4 h-4" style={{ color: "var(--gold-light)" }} />
          <span className="font-montserrat text-sm tracking-wider">
            Manjeshweram Beach, Kasargod, Kerala 671323
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="font-playfair italic text-lg lg:text-xl mb-10"
          style={{ color: "var(--text-muted)" }}
        >
          Where Every Moment Becomes a Cherished Memory
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#booking"
            data-ocid="hero.book_now.button"
            className="inline-flex items-center justify-center px-8 py-4 font-montserrat text-sm font-bold uppercase tracking-widest rounded transition-all hover:brightness-110 hover:shadow-lg"
            style={{
              backgroundColor: "var(--gold-primary)",
              color: "var(--navy-deep)",
              boxShadow: "0 4px 20px rgba(201,162,75,0.4)",
            }}
          >
            Explore The Resort
          </a>
          <a
            href="#rooms"
            data-ocid="hero.rooms.button"
            className="inline-flex items-center justify-center px-8 py-4 font-montserrat text-sm font-bold uppercase tracking-widest rounded border transition-all hover:bg-white/10"
            style={{
              borderColor: "var(--gold-primary)",
              color: "var(--gold-primary)",
            }}
          >
            View Rooms
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.7 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: "var(--text-muted)" }}
      >
        <span className="font-montserrat text-xs tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
        >
          <ChevronDown
            className="w-5 h-5"
            style={{ color: "var(--gold-primary)" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
