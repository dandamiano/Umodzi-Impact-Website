import { ButtonLink } from "@/components/ui/Button";
import { servicesPage } from "@/lib/constants";

type ServicePackagesBridgeProps = {
  href?: string;
};

export function ServicePackagesBridge({
  href = "/packages",
}: ServicePackagesBridgeProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
      <div className="max-w-xl">
        <p className="inline-flex items-center gap-2 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-navy/45 uppercase">
          <span
            aria-hidden="true"
            className="size-1.5 rotate-45 bg-brand-orange"
          />
          {servicesPage.bridgeStamp}
        </p>
        <p className="mt-2 font-display text-lg font-medium tracking-tight text-brand-navy sm:text-xl">
          {servicesPage.bridgeTitle}
        </p>
        <p className="mt-2 max-w-md font-serif text-base leading-snug text-brand-navy/75">
          {servicesPage.bridgeLede}
        </p>
      </div>
      <ButtonLink href={href} variant="secondary" size="large" className="shrink-0">
        {servicesPage.bridgeAction}
      </ButtonLink>
    </div>
  );
}
