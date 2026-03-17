import BookingForm from "../components/BookingForm";
import Contact from "../components/Contact";
import Events from "../components/Events";
import Facilities from "../components/Facilities";
import FloatingButtons from "../components/FloatingButtons";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Rooms from "../components/Rooms";

export default function Home() {
  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--navy-deep)" }}
    >
      <Header />
      <main>
        <Hero />
        <Rooms />
        <Facilities />
        <Events />
        <BookingForm />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
