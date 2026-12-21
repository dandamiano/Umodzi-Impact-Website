import { PackageCard } from "@/components/ui/PackageCard";
import { packageContactHref } from "@/data/packages";
import { cn } from "@/lib/utils";
import type { PackageOffering } from "@/types/content";

type PackageListProps = {
  items: readonly PackageOffering[];
  heading?: "h2" | "h3";
};

/** Full package cards, two per row on desktop. Each enquiry pre-fills the contact brief. */
export function PackageList({ items, heading = "h3" }: PackageListProps) {
  return (
    <ul className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-7">
      {items.map((item, index) => (
        <li
          key={item.id}
          id={item.id}
          className={cn(
            "home-rise scroll-mt-28",
            item.tier === "featured" && "lg:relative lg:z-10",
          )}
          style={{ animationDelay: `${80 + index * 70}ms` }}
        >
          <PackageCard
            name={item.name}
            step={item.step}
            duration={item.duration}
            outcome={item.outcome}
            idealFor={item.idealFor}
            inclusionsLead={item.inclusionsLead}
            inclusions={item.inclusions}
            pricing={item.pricing}
            tier={item.tier}
            badge={item.badge}
            enquiry={{ href: packageContactHref(item.id), label: item.enquiryLabel }}
            as={heading}
          />
        </li>
      ))}
    </ul>
  );
}
