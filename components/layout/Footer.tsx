import { CurrentYear } from "@/components/layout/CurrentYear";
import { Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { SiteLogo } from "@/components/layout/SiteLogo";
import { SocialIconLinks } from "@/components/layout/SocialIcons";
import { Container } from "@/components/ui/Container";
import { contactDetails, publishedSocialChannels } from "@/data/contact";
import { availableNavigation } from "@/data/navigation";
import { footer, site } from "@/lib/constants";

type ContactRow = {
  icon: LucideIcon;
  label: string;
  href?: string;
  external?: boolean;
};

/** Direct ways to reach the team, each with its own icon. */
function contactRows(): ContactRow[] {
  const rows: ContactRow[] = [];
  if (contactDetails.phone) {
    rows.push({
      icon: Phone,
      label: contactDetails.phone,
      href: `tel:${contactDetails.phone.replace(/\s/g, "")}`,
    });
  }
  if (contactDetails.whatsapp) {
    rows.push({
      icon: MessageCircle,
      label: footer.whatsappLabel,
      href: contactDetails.whatsapp,
      external: true,
    });
  }
  if (contactDetails.email) {
    rows.push({
      icon: Mail,
      label: contactDetails.email,
      href: `mailto:${contactDetails.email}`,
    });
  }
  if (contactDetails.address) {
    rows.push({ icon: MapPin, label: contactDetails.address });
  }
  return rows;
}

export function Footer() {
  const contacts = contactRows();
  // Contact has its own column, so the nav list skips Home and Contact.
  const exploreLinks = availableNavigation.filter(
    (item) => item.href !== "/" && item.href !== "/contact",
  );

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-brand-navy/10 bg-paper">
      <div className="h-1 bg-brand-orange" aria-hidden="true" />

      <Container className="relative grid gap-10 py-12 sm:grid-cols-2 sm:gap-12 sm:py-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.6fr)_minmax(0,1fr)] lg:gap-14">
        <div className="max-w-sm sm:col-span-2 lg:col-span-1">
          <SiteLogo size="footer" />
          <p className="mt-3 font-display text-base font-medium tracking-tight text-brand-navy">
            {site.wordmark}
          </p>
          <p className="mt-2 font-serif text-lg leading-snug text-brand-navy/75">
            {footer.punch}
          </p>

          <h2 className="mt-6 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase">
            {footer.valuesStamp}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {footer.valueHighlights.map((name) => (
              <li
                key={name}
                className="border border-brand-navy/12 bg-wash-green/70 px-2.5 py-1 font-display text-xs font-medium text-brand-navy"
              >
                {name}
              </li>
            ))}
          </ul>
          <Link
            href={footer.valuesAction.href}
            className="mt-3 inline-flex text-sm font-medium text-brand-navy/65 underline-offset-4 hover:text-brand-teal hover:underline"
          >
            {footer.valuesAction.label}
          </Link>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase">
            {footer.exploreStamp}
          </h2>
          <ul className="mt-3 flex flex-col items-start gap-2">
            {exploreLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-brand-navy motion-safe:transition-colors hover:text-brand-teal"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase">
            {footer.contactStamp}
          </h2>
          {contacts.length > 0 ? (
            <ul className="mt-3 flex flex-col gap-2.5">
              {contacts.map(({ icon: Icon, label, href, external }) => (
                <li key={label} className="flex items-start gap-2.5 text-sm">
                  <Icon
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-brand-teal"
                    strokeWidth={2}
                  />
                  {href ? (
                    <a
                      href={href}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="break-all text-brand-navy underline-offset-4 motion-safe:transition-colors hover:text-brand-teal hover:underline"
                    >
                      {label}
                    </a>
                  ) : (
                    <span className="leading-relaxed text-brand-navy/70">{label}</span>
                  )}
                </li>
              ))}
            </ul>
          ) : null}

          {publishedSocialChannels.length > 0 ? (
            <SocialIconLinks
              channels={publishedSocialChannels}
              className="mt-4 -ml-2 gap-1 border-t border-brand-navy/10 pt-3"
              linkClassName="size-9 text-brand-navy/70 hover:bg-wash-orange hover:text-brand-orange"
              iconClassName="size-[1.1rem]"
            />
          ) : null}
        </div>
      </Container>

      <div className="border-t border-brand-navy/10 bg-mist">
        <Container className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-brand-navy/65">
            © <CurrentYear /> {site.wordmark}
            <span aria-hidden="true" className="mx-2 text-brand-orange/80">
              ·
            </span>
            <span className="text-brand-navy/55">{footer.location}</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <p className="font-serif text-sm text-brand-teal/80">{footer.wink}</p>
            <a
              href="#main-content"
              className="font-display text-xs font-medium text-brand-navy/65 underline-offset-4 hover:text-brand-teal hover:underline"
            >
              {footer.backToTop}
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
