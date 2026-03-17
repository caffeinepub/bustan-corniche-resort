import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const eventTypes = [
  "Couples Stay",
  "Marriage Function",
  "Family Get-together",
  "Mehndi Function",
  "Birthday Party",
  "Groom-to-Be Package",
  "Bride-to-Be Package",
  "Ear Hearing Ceremony",
  "Corporate Meeting",
  "Other Function",
];

const roomOptions = [
  "Deluxe A/C Room",
  "Sea View Deluxe A/C Room",
  "No Preference",
];

interface FormData {
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  eventType: string;
  guests: string;
  roomPreference: string;
  message: string;
}

const empty: FormData = {
  name: "",
  phone: "",
  email: "",
  checkIn: "",
  checkOut: "",
  eventType: "",
  guests: "",
  roomPreference: "",
  message: "",
};

export default function BookingForm() {
  const [form, setForm] = useState<FormData>(empty);
  const [submitting, setSubmitting] = useState(false);

  const set =
    (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      toast.error("Please fill in your name and phone number.");
      return;
    }
    setSubmitting(true);

    // Save to localStorage
    const booking = {
      id: Date.now().toString(),
      ...form,
      status: "pending" as const,
      createdAt: new Date().toISOString(),
    };
    const existing = JSON.parse(
      localStorage.getItem("bustancorniche_bookings") || "[]",
    );
    existing.push(booking);
    localStorage.setItem("bustancorniche_bookings", JSON.stringify(existing));

    // Open WhatsApp
    const whatsapp =
      localStorage.getItem("bustancorniche_whatsapp") ||
      "https://wa.me/918848418881";
    const msg = `Hello Bustan Corniche!%0A%0A*New Booking Inquiry*%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0ACheck-in: ${form.checkIn}%0ACheck-out: ${form.checkOut}%0AEvent: ${form.eventType}%0AGuests: ${form.guests}%0ARoom: ${form.roomPreference}%0A%0AMessage: ${form.message}`;
    const waUrl = `${whatsapp}?text=${msg}`;
    window.open(waUrl, "_blank");

    toast.success("Inquiry submitted! Redirecting to WhatsApp...");
    setForm(empty);
    setSubmitting(false);
  };

  const inputStyle = {
    backgroundColor: "var(--navy-mid)",
    borderColor: "var(--border-subtle)",
    color: "var(--text-primary)",
  };

  const labelStyle = { color: "var(--text-muted)" };

  return (
    <section
      id="booking"
      className="py-24"
      style={{ backgroundColor: "var(--navy-deep)" }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p
            className="font-montserrat text-xs tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--gold-primary)" }}
          >
            Reservations
          </p>
          <h2
            className="font-playfair text-4xl lg:text-5xl font-bold uppercase tracking-wider mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            Plan Your Perfect Stay
          </h2>
          <div
            className="w-16 h-px mx-auto"
            style={{ backgroundColor: "var(--gold-primary)" }}
          />
          <p
            className="font-montserrat text-sm mt-6"
            style={{ color: "var(--text-muted)" }}
          >
            Fill in the form below and we'll connect with you via WhatsApp
            instantly.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          onSubmit={handleSubmit}
          data-ocid="booking.form"
          className="rounded-2xl border p-8 space-y-6"
          style={{
            backgroundColor: "var(--navy-card)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label
                className="font-montserrat text-xs uppercase tracking-wider"
                style={labelStyle}
              >
                Full Name *
              </Label>
              <Input
                data-ocid="booking.name.input"
                value={form.name}
                onChange={set("name")}
                placeholder="Your full name"
                style={inputStyle}
                required
              />
            </div>
            <div className="space-y-2">
              <Label
                className="font-montserrat text-xs uppercase tracking-wider"
                style={labelStyle}
              >
                Phone Number *
              </Label>
              <Input
                data-ocid="booking.phone.input"
                value={form.phone}
                onChange={set("phone")}
                placeholder="+91 XXXXX XXXXX"
                style={inputStyle}
                required
              />
            </div>
            <div className="space-y-2">
              <Label
                className="font-montserrat text-xs uppercase tracking-wider"
                style={labelStyle}
              >
                Email
              </Label>
              <Input
                data-ocid="booking.email.input"
                type="email"
                value={form.email}
                onChange={set("email")}
                placeholder="your@email.com"
                style={inputStyle}
              />
            </div>
            <div className="space-y-2">
              <Label
                className="font-montserrat text-xs uppercase tracking-wider"
                style={labelStyle}
              >
                Number of Guests
              </Label>
              <Input
                data-ocid="booking.guests.input"
                type="number"
                value={form.guests}
                onChange={set("guests")}
                placeholder="e.g. 50"
                style={inputStyle}
                min="1"
              />
            </div>
            <div className="space-y-2">
              <Label
                className="font-montserrat text-xs uppercase tracking-wider"
                style={labelStyle}
              >
                Check-in Date
              </Label>
              <Input
                data-ocid="booking.checkin.input"
                type="date"
                value={form.checkIn}
                onChange={set("checkIn")}
                style={inputStyle}
              />
            </div>
            <div className="space-y-2">
              <Label
                className="font-montserrat text-xs uppercase tracking-wider"
                style={labelStyle}
              >
                Check-out Date
              </Label>
              <Input
                data-ocid="booking.checkout.input"
                type="date"
                value={form.checkOut}
                onChange={set("checkOut")}
                style={inputStyle}
              />
            </div>
            <div className="space-y-2">
              <Label
                className="font-montserrat text-xs uppercase tracking-wider"
                style={labelStyle}
              >
                Event Type
              </Label>
              <Select
                value={form.eventType}
                onValueChange={(v) => setForm((p) => ({ ...p, eventType: v }))}
              >
                <SelectTrigger
                  data-ocid="booking.eventtype.select"
                  style={inputStyle}
                >
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent>
                  {eventTypes.map((et) => (
                    <SelectItem key={et} value={et}>
                      {et}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label
                className="font-montserrat text-xs uppercase tracking-wider"
                style={labelStyle}
              >
                Room Preference
              </Label>
              <Select
                value={form.roomPreference}
                onValueChange={(v) =>
                  setForm((p) => ({ ...p, roomPreference: v }))
                }
              >
                <SelectTrigger
                  data-ocid="booking.room.select"
                  style={inputStyle}
                >
                  <SelectValue placeholder="Select room" />
                </SelectTrigger>
                <SelectContent>
                  {roomOptions.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label
              className="font-montserrat text-xs uppercase tracking-wider"
              style={labelStyle}
            >
              Special Requests / Message
            </Label>
            <Textarea
              data-ocid="booking.message.textarea"
              value={form.message}
              onChange={set("message")}
              placeholder="Tell us about your event, special requirements, dietary needs..."
              rows={4}
              style={inputStyle}
            />
          </div>

          <div className="text-center">
            <button
              type="submit"
              data-ocid="booking.submit.button"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-10 py-4 rounded font-montserrat text-sm font-bold uppercase tracking-widest transition-all hover:brightness-110 disabled:opacity-60"
              style={{
                backgroundColor: "var(--gold-primary)",
                color: "var(--navy-deep)",
                boxShadow: "0 4px 20px rgba(201,162,75,0.3)",
              }}
            >
              <Send className="w-4 h-4" />
              {submitting ? "Submitting..." : "Submit Request"}
            </button>
            <p
              className="font-montserrat text-xs mt-3"
              style={{ color: "var(--text-muted)" }}
            >
              Your inquiry will be sent via WhatsApp for instant response.
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
