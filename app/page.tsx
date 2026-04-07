import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Mindset from "@/components/Mindset";
import Projects from "@/components/Projects";
import Infra from "@/components/Infra";
import AI from "@/components/AI";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen" style={{ background: "var(--bg)" }}>
      <Nav />
      <Hero />
      <hr className="term" />
      <Mindset />
      <hr className="term" />
      <Projects />
      <hr className="term" />
      <Infra />
      <hr className="term" />
      <AI />
      <hr className="term" />
      <ContactSection />
      <hr className="term" />
      <Footer />
    </main>
  );
}
