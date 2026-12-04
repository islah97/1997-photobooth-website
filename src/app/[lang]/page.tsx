import { BackToTop } from "@/components/layout/BackToTop";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Experience } from "@/components/sections/Experience";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Packages } from "@/components/sections/Packages";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustBar } from "@/components/sections/TrustBar";
import { site } from "@/config/site";
import { resolveBusiness } from "@/lib/booking-data";
import { loadBookingData, loadBrandLogo, loadPage } from "@/lib/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const [{ locale, dict, ...saved }, bookingData, brandLogo] = await Promise.all([
    loadPage((await params).lang),
    loadBookingData(),
    loadBrandLogo(),
  ]);
  const business = resolveBusiness(bookingData, { ...site, tiers: dict.packages.tiers });
  const logo = brandLogo
    ? { src: brandLogo.src, width: brandLogo.width, height: brandLogo.height }
    : site.logo;
  const enquiryUrl = buildWhatsAppUrl(business.whatsappNumber, dict.whatsapp.message);
  const { SUPABASE_URL: url, SUPABASE_PUBLISHABLE_KEY: key } = process.env;
  // The publishable key is made for browsers; the database rules decide what it can do.
  const visitorSource = url && key ? { url, key, liveHost: new URL(site.url).hostname } : undefined;

  return (
    <>
      <a
        href="#main"
        className="label-caps sr-only rounded-full bg-gold px-5 py-3 text-obsidian focus:not-sr-only focus:fixed! focus:top-4 focus:left-4 focus:z-[60]"
      >
        {dict.nav.skip}
      </a>
      <Navbar
        locale={locale}
        logo={logo}
        nav={dict.nav}
        bookingUrl={site.bookingUrl}
        enquiryUrl={enquiryUrl}
        enquiryLabel={dict.whatsapp.label}
      />
      <main id="main">
        <Hero hero={dict.hero} bookingUrl={site.bookingUrl} designs={saved.stripDesigns} />
        <TrustBar highlights={dict.highlights} />
        <Experience experience={dict.experience} />
        <Gallery
          gallery={dict.gallery}
          photos={saved.gallery}
          designs={saved.stripDesigns}
          showSampleNote={site.showSampleNotices && !(saved.gallery && saved.stripDesigns.length)}
        />
        <Packages
          packages={dict.packages}
          tiers={business.tiers}
          extraHourPrice={business.extraHourPrice}
        />
        <Process process={dict.process} />
        <Testimonials
          testimonials={dict.testimonials}
          showSampleNote={site.showSampleNotices && !saved.ownTestimonials}
        />
        <Faq faq={dict.faq} />
        <FinalCta finalCta={dict.finalCta} bookingUrl={site.bookingUrl} />
      </main>
      <Footer
        logo={logo}
        footer={dict.footer}
        serviceArea={saved.serviceArea}
        instagramUrl={saved.instagramUrl}
        enquiryUrl={enquiryUrl}
        year={new Date().getFullYear()}
        visitorSource={visitorSource}
      />
      <BackToTop label={dict.backToTop} />
      <FloatingWhatsApp href={enquiryUrl} label={dict.whatsapp.label} />
    </>
  );
}
