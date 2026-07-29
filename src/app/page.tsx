import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import Experiences from "@/components/Experiences";
import FeaturedExpeditions from "@/components/FeaturedExpeditions";
import Team from "@/components/Team";
import Testimonial from "@/components/Testimonial";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Introduction />
      <Experiences />
      <FeaturedExpeditions />
      <Team />
      <Testimonial />
      <Footer />
    </main>
  );
}
