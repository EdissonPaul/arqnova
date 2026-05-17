import Header from "./components/ui/Header";
import Hero from "./components/ui/Hero";
import TechStack from "./components/ui/TechStack";
import Footer from "./components/ui/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        <Hero />
        <TechStack />
      </main>
      <Footer />
    </>
  );
}
