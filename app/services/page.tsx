import type { Metadata } from "next";
import { ServicePortfolio } from "@/components/ui/ServicePortfolio";
import {
  serviceGroups,
  servicesClosingPhoto,
  servicesHeroPhoto,
  servicesSupportPhoto,
} from "@/data/services";
import { servicesPage } from "@/lib/constants";

export const metadata: Metadata = {
  title: servicesPage.title,
  description:
    "Facilitation, logistics and photography for team days in Malawi. Pick one service, or let us look after the whole day.",
};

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
