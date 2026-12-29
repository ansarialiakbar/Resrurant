import {
  Clock,
  ExternalLink,
  Instagram,
  Facebook,
  Youtube,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { restaurantConfig } from "@/config/restaurant.config";
import type { SocialLink } from "@/types/restaurant";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";

const socialIconMap: Record<SocialLink["platform"], typeof Instagram> = {
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  tripadvisor: Globe,
};

export function ContactSection() {
  const { contact, openingHours, socials } = restaurantConfig;
  const whatsappUrl = buildGeneralWhatsAppUrl();

  return (
    <section
      id="contact"
      className="relative bg-background py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Visit Us"
          title="Contact & Location"
          description="We look forward to hosting you for lunch, evening drinks, family dinners, and private celebrations."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Card */}
          <Reveal className="flex flex-col justify-between rounded-sm border border-border-subtle bg-surface p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-accent/35 bg-accent/10 text-accent">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                    Address
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                    {contact.addressLine1}
                    <br />
                    {contact.addressLine2}
                    <br />
                    {contact.cityStatePin}
                  </p>
                  <p className="mt-1 text-xs text-muted">{contact.landmark}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-border-subtle pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-accent/35 bg-accent/10 text-accent">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                    Phone
                  </h3>
                  <a
                    href={contact.phoneHref}
                    className="mt-1.5 block text-sm font-medium text-foreground transition-colors hover:text-accent"
                  >
                    {contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-border-subtle pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-accent/35 bg-accent/10 text-accent">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                    Email
                  </h3>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1.5 block break-all text-sm text-foreground/90 transition-colors hover:text-accent"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-border-subtle pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-accent/35 bg-accent/10 text-accent">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="w-full">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                    Opening Hours
                  </h3>
                  <ul className="mt-2 space-y-2 text-sm">
                    {openingHours.map((item) => (
                      <li
                        key={item.days}
                        className="flex flex-wrap items-baseline justify-between gap-2"
                      >
                        <span className="text-foreground/85">{item.days}</span>
                        <span className="text-muted tabular-nums">
                          {item.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4 border-t border-border-subtle pt-6">
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button variant="whatsapp" className="w-full">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Chat on WhatsApp
                  </Button>
                </a>
                <a
                  href={contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button variant="outline" className="w-full">
                    Directions
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </a>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
                  Follow Us
                </span>
                <div className="flex items-center gap-2">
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
            </div>
          </Reveal>

          {/* Configurable Google Maps Embed */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-sm border border-border-subtle bg-surface">
              <iframe
                title={`${restaurantConfig.name} location map`}
                src={contact.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[380px] w-full border-0 grayscale contrast-110 invert-[0.88] hue-rotate-180 lg:min-h-full"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
