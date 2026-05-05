import { SiteHeader } from "@/components/sections/site-header";
import { HomeHero } from "@/components/sections/home-hero";
import { HeroContactBand } from "@/components/sections/hero-contact-band";
import { AccreditationsSection } from "@/components/sections/accreditations-section";
import { SiteFooter } from "@/components/sections/site-footer";
import type { HomepageData } from "@/types/sanity";

type HomePageProps = {
  data?: HomepageData;
};

export function HomePage({ data }: HomePageProps) {
  return (
    <div className="preview-page">
      <SiteHeader settings={data?.header} links={data?.navigation} />

      <main id="home" className="preview-main">
        <HomeHero hero={data?.hero} />
        <HeroContactBand section={data?.heroContactBand} />
        <AccreditationsSection section={data?.accreditations} />
      </main>

      <SiteFooter footer={data?.footer} />
    </div>
  );
}
