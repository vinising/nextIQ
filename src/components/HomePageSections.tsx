import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { VisionMission } from "@/components/sections/VisionMission";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Portfolio } from "@/components/sections/Portfolio";
import { Execution } from "@/components/sections/Execution";
import { Partners } from "@/components/sections/Partners";
import { Stats } from "@/components/sections/Stats";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { VideoGallery } from "@/components/sections/VideoGallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Team } from "@/components/sections/Team";
import { ContactCTA, ThankYouCTA } from "@/components/sections/ContactCTA";
import { getSite } from "@/lib/content-server";

export async function HomePageSections() {
  const site = await getSite();

  return (
    <>
      <Hero site={site} />
      <About />
      <VisionMission />
      <WhyChoose />
      <Services />
      <Process />
      <Portfolio />
      <Execution />
      <Partners />
      <Stats />
      <BeforeAfter />
      <VideoGallery />
      <Testimonials />
      <Team />
      <ContactCTA />
      <ThankYouCTA />
    </>
  );
}
