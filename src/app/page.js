import Hero from "../components/home/Hero";
import Demo from "../components/home/Demo";
import Desk from "../components/home/Desk";
import Rust from "../components/home/Rust";
import Capture from "../components/home/Capture";
import Data from "../components/home/Data";
import Agents from "../components/home/Agents";
import { FAQ, Get, Next, Questions } from "../components/home/Rest";
import Footer from "../components/Footer";

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <main>
        <Hero />
        <Demo />
        <Desk />
        <Rust />
        <Capture />
        <Data />
        <Agents />
        <Next />
        <Questions />
        <Get />
      </main>
      <Footer />
    </>
  );
}
