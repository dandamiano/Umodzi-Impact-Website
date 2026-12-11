import { SocialIconLinks } from "@/components/layout/SocialIcons";
import { Container } from "@/components/ui/Container";
import { contactPage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { ContactLink } from "@/data/contact";
import type { SocialChannel } from "@/types/content";

type ContactChannelsProps = {
  links: readonly ContactLink[];
  social: readonly (SocialChannel & { href: string })[];
  address?: string;
};

function channelKind(href: string): "phone" | "email" | "other" {
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("mailto:")) return "email";
  return "other";
}

function channelCaption(href: string): string | null {
  const kind = channelKind(href);
  if (kind === "phone") return contactPage.channelsPhoneLabel;
  if (kind === "email") return contactPage.channelsEmailLabel;
  return null;
}

/**
 * Direct channels — polished escape hatch.
 * Phone + email first, social icons trailing in the same row.
 */
export function ContactChannels({
  links,
  social,
  address,
}: ContactChannelsProps) {
  const hasChannels = links.length > 0 || social.length > 0 || Boolean(address);

  if (!hasChannels) return null;

  return (
    <section
      id="contact-channels"
      aria-labelledby="contact-channels-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-wash-teal py-10 sm:py-12 lg:py-14"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,color-mix(in_srgb,var(--color-brand-teal)_16%,transparent),transparent_44%),radial-gradient(ellipse_at_92%_100%,color-mix(in_srgb,var(--color-brand-orange)_8%,transparent),transparent_48%)]" />
        <span className="absolute top-14 left-[10%] size-2 rotate-45 bg-brand-navy/20" />
        <span className="absolute top-24 right-[12%] size-10 rotate-6 rounded-full border border-dashed border-brand-teal/30" />
      </div>

      <Container className="relative">
        <div className="mb-5 flex flex-wrap items-center gap-3 sm:mb-6">
          <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            {contactPage.channelsStamp}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/10 sm:block"
          />
          <span className="font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-navy/35 uppercase">
            {contactPage.channelsMeta}
          </span>
        </div>

        <div className="overflow-hidden border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
          <div className="relative border-b border-brand-navy/10 px-5 py-5 sm:px-7 sm:py-6 lg:px-8">
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-orange"
            />
            <h2
              id="contact-channels-heading"
              className="font-billboard text-[clamp(1.35rem,2.8vw,2.1rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.08]"
            >
              <span>{contactPage.channelsTitleLead} </span>
              <span className="text-brand-orange">
                {contactPage.channelsTitlePunch}
              </span>
            </h2>
          </div>

          <div className="space-y-4 px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-stretch sm:gap-3">
              {links.map((item, index) => {
                const caption = channelCaption(item.href);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group flex min-h-14 min-w-0 flex-1 flex-col justify-center border-2 border-brand-navy bg-paper px-4 py-3 shadow-[3px_3px_0_0_color-mix(in_srgb,var(--color-brand-navy)_12%,transparent)] motion-safe:transition-[transform,background-color] motion-safe:duration-200 hover:-translate-y-0.5 hover:bg-mist sm:max-w-xs",
                      index % 2 === 0 ? "-rotate-1" : "rotate-1",
                    )}
                  >
                    {caption ? (
                      <span className="font-display text-[0.6rem] font-semibold tracking-[0.14em] text-brand-navy/45 uppercase">
                        {caption}
                      </span>
                    ) : null}
                    <span className="font-display text-sm font-semibold text-brand-navy sm:text-base">
                      {item.label}
                    </span>
                  </a>
                );
              })}

              {social.length > 0 ? (
                <div className="flex items-center gap-2 sm:ml-1 sm:pl-2 sm:border-l sm:border-brand-navy/10">
                  <SocialIconLinks
                    channels={social}
                    className="gap-2"
                    linkClassName="size-11 border border-brand-navy/12 bg-mist text-brand-navy/70 motion-safe:transition-colors hover:border-brand-teal/45 hover:bg-paper hover:text-brand-navy"
                    iconClassName="size-5"
                  />
                </div>
              ) : null}
            </div>

            {address ? (
              <p className="border border-dashed border-brand-navy/15 bg-mist/70 px-3.5 py-2.5 text-xs leading-relaxed text-brand-navy/60 sm:text-sm">
                {address}
              </p>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
