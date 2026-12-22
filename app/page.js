import AboutUsValues from "./Components/AboutUsValues";
import Header from "./Components/Header";
import Services from "./Components/Services";
import FooterV2 from "./Components/FooterV2";
import Contact from "./Components/Contact";
import Float from "./Components/Float";
import Slogan from "./Components/Slogan";
import Cover from "./Components/Cover";
export default function Home() {
  return (
    <main className="w-full font-sans">
      <Header />
      <Cover />
      <AboutUsValues />
      <Slogan />
      <Float />
      <Services />
      <Contact />
      <FooterV2 />
    </main>
  );
}
