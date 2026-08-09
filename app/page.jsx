import Loader from "@/components/Loader";
import ScrollProgress from "@/components/ScrollProgress";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Marquee from "@/components/Marquee";
import BeforeAfter from "@/components/BeforeAfter";
import Services from "@/components/Services";
import AboutBand from "@/components/AboutBand";
import Portfolio from "@/components/Portfolio";
import RubToClean from "@/components/RubToClean";
import Reviews from "@/components/Reviews";
import BookingForm from "@/components/BookingForm";
import Socials from "@/components/Socials";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";

export default function Page() {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <TrustStrip />
        <Marquee />
        <BeforeAfter />
        <Services />
        <AboutBand />
        <Portfolio />
        <RubToClean />
        <Reviews />
        <BookingForm />
        <Socials />
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
