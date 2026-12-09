import About from "@/components/About";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Interests from "@/components/Interests";
import Nav from "@/components/Nav";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <main>
        <About />
        <Interests />
      </main>
      <Footer />
    </>
  );
}
