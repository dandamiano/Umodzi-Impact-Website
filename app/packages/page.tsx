import type { Metadata } from "next";
import { PackagePortfolio } from "@/components/ui/PackagePortfolio";
import {
  packages,
  packagesBackgroundPhoto,
  packagesClosingPhoto,
  packagesSupportPhoto,
} from "@/data/packages";
import { packagesPage } from "@/lib/constants";

export const metadata: Metadata = {
  title: packagesPage.title,
  description: packagesPage.description,
};

export default function PackagesPage() {
  return (
    <PackagePortfolio
      items={packages}
      heroPhoto={packagesBackgroundPhoto}
      supportPhoto={packagesSupportPhoto}
      closingPhoto={packagesClosingPhoto}
    />
  );
}
