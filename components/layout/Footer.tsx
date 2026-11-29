import { Mail } from "lucide-react";
import Link from "next/link";
import { SiteLogo } from "@/components/layout/SiteLogo";
import { SocialIconLinks } from "@/components/layout/SocialIcons";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { contactDetails, contactLinks, publishedSocialChannels } from "@/data/contact";
import { availableNavigation } from "@/data/navigation";
import { footer, site } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Footer() {
  const year = new Date().getFullYear();
  const contacts = contactLinks(contactDetails);
  const exploreLinks = availableNavigation.filter((item) => item.href !== "/");
  const mailHref = contactDetails.email
    ? `mailto:${contactDetails.email}`
    : null;

  return (
    <footer className="relative mt-auto overflow-hidden bg-paper">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_0%,color-mix(in_srgb,var(--color-brand-orange)_14%,transparent),transparent_42%),radial-gradient(ellipse_at_88%_100%,color-mix(in_srgb,var(--color-brand-green)_8%,transparent),transparent_48%)]" />
        <span className="absolute top-8 right-[10%] size-2.5 rotate-45 bg-brand-orange/45" />
      </div>

      <Container className="relative py-8 sm:py-10 lg:py-11">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            Site map
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/10 sm:block"
          />
          <span className="font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-navy/35 uppercase">
            {footer.location}
          </span>
        </div>

        <div className="overflow-hidden border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
          <div className="relative grid gap-5 border-b border-brand-navy/10 px-5 py-5 sm:gap-6 sm:px-6 sm:py-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)_auto] lg:items-center lg:gap-8 lg:px-7">
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-orange"
            />

            <div className="min-w-0 pl-1">
              <div className="flex items-center gap-3">
                <SiteLogo size="footer" />
                <div className="min-w-0">
                  <p className="font-display text-sm font-medium tracking-tight text-brand-navy sm:text-base">
                    {site.wordmark}
                  </p>
                  <p className="mt-1 max-w-[16rem] border-l border-brand-orange/50 pl-2.5 font-serif text-[0.95rem] leading-snug text-brand-navy/65 italic sm:text-base">
                    {footer.punch}
                  </p>
                </div>
              </div>

              {(contacts.length > 0 || contactDetails.address) && (
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-brand-navy/10 pt-3">
                  {contacts.map((item, index) => (
                    <span key={item.href} className="flex items-center gap-x-3">
                      {index > 0 ? (
                        <span aria-hidden="true" className="text-brand-orange/70">
                          ·
                        </span>
                      ) : null}
                      <a
                        href={item.href}
                        className="text-sm text-brand-navy/70 underline-offset-4 hover:text-brand-teal hover:underline"
                      >
                        {item.label}
                      </a>
                    </span>
                  ))}
                  {contactDetails.address ? (
                    <span className="w-full text-sm text-brand-navy/55 sm:w-auto">
                      {contacts.length > 0 ? (
                        <span aria-hidden="true" className="mr-3 text-brand-orange/70">
                          ·
                        </span>
                      ) : null}
                      {contactDetails.address}
                    </span>
                  ) : null}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <p className="inline-flex items-center gap-1.5 font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-orange uppercase">
                <span
                  aria-hidden="true"
                  className="size-1.5 rotate-45 bg-brand-orange"
                />
                {footer.valuesStamp}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {footer.valueHighlights.map((name, index) => (
                  <span
                    key={name}
                    className={cn(
                      "border border-brand-navy/12 bg-wash-green/80 px-2.5 py-1 font-display text-xs font-medium text-brand-navy shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-navy)_8%,transparent)]",
                      index % 2 === 0 ? "-rotate-1" : "rotate-1",
                    )}
                  >
                    {name}
                  </span>
                ))}
              </div>
              <p className="mt-2.5 font-serif text-sm text-brand-teal/85">
                {footer.wink}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:items-end">
              <div className="flex flex-wrap items-center gap-2">
                {publishedSocialChannels.length > 0 ? (
                  <SocialIconLinks
                    channels={publishedSocialChannels}
                    className="gap-2"
                    linkClassName="size-10 rounded-none border border-brand-navy/12 bg-paper text-brand-navy shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-navy)_8%,transparent)] hover:border-brand-orange/50 hover:bg-brand-orange hover:text-brand-navy"
                  />
                ) : null}
                {mailHref ? (
                  <a
                    href={mailHref}
                    aria-label="Email Umodzi Impact"
                    className="inline-flex size-10 items-center justify-center border border-brand-navy/12 bg-paper text-brand-navy shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-navy)_8%,transparent)] motion-safe:transition-colors hover:border-brand-orange/50 hover:bg-brand-orange hover:text-brand-navy"
                  >
                    <Mail aria-hidden="true" className="size-4" strokeWidth={1.75} />
                  </a>
                ) : null}
              </div>
              <ButtonLink href={footer.cta.href} variant="primary" size="large">
                {footer.cta.label}
              </ButtonLink>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-1 gap-y-2 border-t border-brand-navy/10 px-5 py-3 sm:px-6 sm:py-3.5 lg:px-7"
          >
            <h2 className="mr-2 inline-flex items-center gap-1.5 font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-orange uppercase">
              <span
                aria-hidden="true"
                className="size-1.5 rotate-45 bg-brand-orange"
              />
              {footer.exploreStamp}
            </h2>

            <ul className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1 gap-y-1">
              {exploreLinks.map((item, index) => (
                <li key={item.href} className="flex items-center gap-x-1">
                  {index > 0 ? (
                    <span
                      aria-hidden="true"
                      className="px-0.5 font-display text-[0.65rem] text-brand-navy/25"
                    >
                      /
                    </span>
                  ) : null}
                  <Link
                    href={item.href}
                    className="font-display text-sm font-medium text-brand-navy motion-safe:transition-colors hover:text-brand-teal"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-1 border-t border-brand-navy/10 bg-mist px-5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-7">
            <p className="text-sm text-brand-navy/65">
              © {year} {site.wordmark}
              <span aria-hidden="true" className="mx-2 text-brand-orange/80">
                ·
              </span>
              <span className="text-brand-navy/55">{footer.location}</span>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
