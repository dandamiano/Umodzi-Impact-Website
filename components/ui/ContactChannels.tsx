import { Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { SocialIconLinks } from "@/components/layout/SocialIcons";
import { Container } from "@/components/ui/Container";
import { contactPage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { ContactDetails, SocialChannel } from "@/types/content";

type ContactChannelsProps = {
  details: ContactDetails;
  social: readonly (SocialChannel & { href: string })[];
};

type ChannelCard = {
  key: string;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  Icon: LucideIcon;
};

/** One card per confirmed way to reach the team, plus a "Follow along" card for social. */
function channelCards(details: ContactDetails): ChannelCard[] {
  const labels = contactPage.channelLabels;
  const cards: ChannelCard[] = [];

  if (details.phone) {
    cards.push({
      key: "phone",
      label: labels.call,
      value: details.phone,
      href: `tel:${details.phone.replace(/\s/g, "")}`,
      Icon: Phone,
    });
  }
  if (details.whatsapp) {
    cards.push({
      key: "whatsapp",
      label: labels.whatsapp,
      value: labels.whatsappValue,
      href: details.whatsapp,
      external: true,
      Icon: MessageCircle,
    });
  }
  if (details.email) {
    cards.push({
      key: "email",
      label: labels.email,
      value: details.email,
      href: `mailto:${details.email}`,
      Icon: Mail,
    });
  }
  if (details.address) {
    cards.push({
      key: "address",
      label: labels.address,
      value: details.address,
      Icon: MapPin,
    });
  }

  return cards;
}

/** Alternating tilt and tape so the cards read as pinned notes, not a button row. */
const tilts = ["-rotate-1", "rotate-1", "-rotate-[0.6deg]", "rotate-[0.8deg]"];

const cardClass =
  "gallery-polaroid relative flex h-full items-center gap-4 border border-brand-navy/10 bg-paper px-4 py-4 shadow-[0_14px_32px_rgb(49_65_114/0.12)] sm:px-5 sm:py-5";

function IconTile({ Icon }: { Icon: LucideIcon }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-11 shrink-0 items-center justify-center bg-wash-orange text-brand-orange ring-1 ring-brand-orange/25"
    >
      <Icon className="size-5" strokeWidth={2} />
    </span>
  );
}

function CardText({ label, value }: { label: string; value: string }) {
  return (
    <span className="min-w-0">
      <span className="block font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase">
        {label}
      </span>
      <span className="mt-1 block break-words font-display text-base font-medium text-brand-navy sm:text-lg">
        {value}
      </span>
    </span>
  );
}

export function ContactChannels({ details, social }: ContactChannelsProps) {
  const cards = channelCards(details);
  const total = cards.length + (social.length > 0 ? 1 : 0);

  if (total === 0) return null;

  return (
    <section
      id="contact-channels"
      aria-labelledby="contact-channels-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-wash-teal py-12 sm:py-14"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute top-12 left-[10%] size-2 rotate-12 bg-brand-orange/60" />
        <span className="absolute top-20 right-[9%] hidden size-3 rounded-full border border-brand-green/40 sm:block" />
      </div>

      <Container className="relative">
        <header className="home-rise relative">
          <span
            className="gallery-stamp mb-3 inline-block rotate-[-6deg] border border-brand-orange/70 bg-paper px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase"
            aria-hidden="true"
          >
            {contactPage.channelsStamp}
          </span>
          <h2
            id="contact-channels-heading"
            className="font-display text-[1.65rem] font-medium tracking-tight text-brand-navy min-[400px]:text-3xl md:whitespace-nowrap md:text-4xl lg:text-[2.75rem]"
          >
            {contactPage.channelsTitle}
          </h2>
          <p className="mt-4 max-w-lg font-serif text-xl leading-snug text-brand-navy/75 sm:text-2xl">
            {contactPage.channelsLede}
          </p>
        </header>

        <ul
          className={cn(
            "gallery-rise mt-9 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6",
            total >= 3 && "lg:grid-cols-3",
            total >= 4 && "xl:grid-cols-4",
          )}
        >
          {cards.map((card, index) => (
            <li key={card.key} className={cn("relative", tilts[index % tilts.length])}>
              <span
                aria-hidden="true"
                className="gallery-tape absolute -top-1.5 left-1/2 z-10 -translate-x-1/2 -rotate-3 scale-90"
              />
              {card.href ? (
                <a
                  href={card.href}
                  {...(card.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={cn(
                    cardClass,
                    "group motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgb(49_65_114/0.18)]",
                  )}
                >
                  <IconTile Icon={card.Icon} />
                  <CardText label={card.label} value={card.value} />
                </a>
              ) : (
                <div className={cardClass}>
                  <IconTile Icon={card.Icon} />
                  <CardText label={card.label} value={card.value} />
                </div>
              )}
            </li>
          ))}

          {social.length > 0 ? (
            <li className={cn("relative", tilts[cards.length % tilts.length])}>
              <span
                aria-hidden="true"
                className="gallery-tape absolute -top-1.5 left-1/2 z-10 -translate-x-1/2 rotate-3 scale-90"
              />
              <div className={cn(cardClass, "justify-between")}>
                <span className="block font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase">
                  {contactPage.channelLabels.follow}
                </span>
                <SocialIconLinks
                  channels={social}
                  className="gap-2"
                  linkClassName="size-11 rounded-none bg-wash-teal text-brand-navy ring-1 ring-brand-navy/10 hover:bg-brand-navy hover:text-white"
                  iconClassName="size-5"
                />
              </div>
            </li>
          ) : null}
        </ul>
      </Container>
    </section>
  );
}
