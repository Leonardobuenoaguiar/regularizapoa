import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Problems from "./components/Problems";
import Process from "./components/Process";
import Stats from "./components/Stats";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <Nav />
      <main>
        <Hero />
        <Problems />
        <Process />
        <Stats />
        <CTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
