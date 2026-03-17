import { Phone } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";
import { useActor } from "../hooks/useActor";

const DEFAULTS = {
  whatsapp: "https://wa.me/918848418881",
  instagram: "https://instagram.com/bustancorniche",
  phone: "tel:+918848418881",
};

export default function FloatingButtons() {
  const { actor } = useActor();
  const [links, setLinks] = useState(DEFAULTS);

  useEffect(() => {
    if (!actor) return;
    actor
      .isCallerAdmin()
      .catch(() => {})
      .finally(() => {
        // Attempt to get site settings - for now we store/read from localStorage for float buttons
        // as backend SiteSettings requires auth
      });
  }, [actor]);

  // Read from localStorage if admin has saved links
  useEffect(() => {
    // We persist links in localStorage when admin saves them from backend
    const waLink = localStorage.getItem("bustancorniche_whatsapp");
    const igLink = localStorage.getItem("bustancorniche_instagram");
    const phLink = localStorage.getItem("bustancorniche_phone");
    setLinks({
      whatsapp: waLink || DEFAULTS.whatsapp,
      instagram: igLink || DEFAULTS.instagram,
      phone: phLink || DEFAULTS.phone,
    });
  }, []);

  const btns = [
    {
      href: links.whatsapp,
      icon: SiWhatsapp,
      label: "WhatsApp",
      bg: "#25D366",
      ocid: "float.whatsapp.button",
    },
    {
      href: links.instagram,
      icon: SiInstagram,
      label: "Instagram",
      bg: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
      ocid: "float.instagram.button",
    },
    {
      href: links.phone,
      icon: Phone,
      label: "Call",
      bg: "var(--gold-primary)",
      ocid: "float.phone.button",
    },
  ];

  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col gap-3">
      {btns.map(({ href, icon: Icon, label, bg, ocid }, i) => (
        <motion.a
          key={label}
          href={href}
          target={href.startsWith("tel") ? "_self" : "_blank"}
          rel="noopener noreferrer"
          data-ocid={ocid}
          aria-label={label}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
          whileHover={{ scale: 1.12 }}
          className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg"
          style={{
            background: bg,
            boxShadow: "0 4px 15px rgba(0,0,0,0.4)",
          }}
        >
          <Icon className="w-5 h-5" />
        </motion.a>
      ))}
    </div>
  );
}
