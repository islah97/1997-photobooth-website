import { MapPin, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { ThreadsIcon, TikTokIcon } from "@/components/ui/SocialIcons";
import { site } from "@/config/site";
import type { Dictionary } from "@/lib/i18n";
import { Logo, type LogoImage } from "./Logo";
import { VisitorCounter, type VisitorSource } from "./VisitorCounter";

type Props = {
  logo: LogoImage;
  footer: Dictionary["footer"];
  enquiryUrl: string;
  serviceArea: string;
  instagramUrl: string;
  year: number;
  visitorSource?: VisitorSource;
};

export function Footer({ logo, footer, enquiryUrl, serviceArea, instagramUrl, year, visitorSource }: Props) {
  const linkStyle = "inline-flex items-center gap-3 text-sm transition-colors hover:text-champagne";
  const socials = [
    { name: "Instagram", href: instagramUrl, Icon: InstagramIcon },
    { name: "Threads", href: site.threadsUrl, Icon: ThreadsIcon },
    { name: "TikTok", href: site.tiktokUrl, Icon: TikTokIcon },
  ];

  return (
    <footer className="bg-obsidian px-6 pt-20 pb-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 text-center md:grid-cols-4 md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Logo image={logo} className="h-24" />
            <p className="mt-5 max-w-56 font-serif text-lg text-ivory/80 italic">{footer.tagline}</p>
          </div>
          <div>
            <p className="label-caps text-gold">{footer.serviceAreaLabel}</p>
            <p className="mt-5 flex flex-col items-center gap-3 text-sm leading-relaxed md:flex-row md:items-start">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} />
              <span>{serviceArea}</span>
            </p>
          </div>
          <div>
            <p className="label-caps text-gold">{footer.contactLabel}</p>
            <a href={enquiryUrl} target="_blank" rel="noopener noreferrer" className={`mt-5 ${linkStyle}`}>
              <MessageCircle className="size-4 text-gold" strokeWidth={1.5} />
              WhatsApp
            </a>
          </div>
          <div>
            <p className="label-caps text-gold">{footer.followLabel}</p>
            <ul className="mt-5 flex flex-col items-center gap-3 md:items-start">
              {socials.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={linkStyle}>
                    <Icon className="size-4 text-gold" />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="hairline mt-16" />
        {visitorSource && (
          <VisitorCounter source={visitorSource} todayLabel={footer.visitorsToday} monthLabel={footer.visitorsMonth} />
        )}
        <p className="mt-3 text-center text-xs tracking-wider">
          © {year} {site.name}. {footer.rights}
        </p>
      </div>
    </footer>
  );
}
