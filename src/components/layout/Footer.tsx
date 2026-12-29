import {
  Instagram,
  Facebook,
  Youtube,
  Globe,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { restaurantConfig } from "@/config/restaurant.config";
import type { SocialLink } from "@/types/restaurant";
import { BrandLogo } from "@/components/shared/BrandLogo";

const socialIconMap: Record<SocialLink["platform"], typeof Instagram> = {
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  tripadvisor: Globe,
};

export function Footer() {
  const { contact, openingHours, socials, navigation, footer } =
    restaurantConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-[#0C0B09] text-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label={`${restaurantConfig.name} home`}>
              <BrandLogo />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              {footer.tagline}
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {socials.map((social) => {
                const Icon = socialIconMap[social.platform];
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              Hours
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {openingHours.map((slot) => (
                <li key={slot.days}>
                  <p className="text-foreground/90">{slot.days}</p>
                  <p className="text-xs text-muted tabular-nums">
                    {slot.hours}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>
                  {contact.addressLine1}, {contact.cityStatePin}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <a
                  href={contact.phoneHref}
                  className="transition-colors hover:text-foreground"
                >
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all transition-colors hover:text-foreground"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-border-subtle pt-6 text-center text-xs text-muted sm:flex-row sm:text-left">
          <p>
            © {year} {footer.copyrightOwner}. All rights reserved.
          </p>
          {restaurantConfig.isDemo && (
            <p className="text-[11px] text-muted/80">
              {restaurantConfig.demoNotice}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
