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
  description: servicesPage.description,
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
