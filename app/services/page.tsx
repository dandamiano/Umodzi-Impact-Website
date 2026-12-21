import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { ServicePortfolio } from "@/components/ui/ServicePortfolio";
import {
  serviceGroups,
  servicesClosingPhoto,
  servicesHeroPhoto,
  servicesSupportPhoto,
} from "@/data/services";
import { servicesPage } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: servicesPage.title,
  description:
    "Facilitation, logistics and photography for team days in Malawi. Pick one service, or let us look after the whole day.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <ServicePortfolio
      groups={serviceGroups}
      heroPhoto={servicesHeroPhoto}
      supportPhoto={servicesSupportPhoto}
      closingPhoto={servicesClosingPhoto}
    />
  );
}
