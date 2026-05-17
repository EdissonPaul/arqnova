import Header from "../components/ui/Header";
import TechnologiesHero from "../components/ui/TechnologiesHero";
import TechnologiesBento from "../components/ui/TechnologiesBento";
import Footer from "../components/ui/Footer";

export default function TecnologiasPage() {
  return (
    <>
      <Header />
      <main className="flex-grow pt-8 pb-20 px-8 md:px-16 max-w-7xl mx-auto w-full flex flex-col gap-16">
        <TechnologiesHero />
        <TechnologiesBento />
      </main>
      <Footer />
    </>
  );
}
