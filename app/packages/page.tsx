import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PackagePortfolio } from "@/components/ui/PackagePortfolio";
import {
  packages,
  packagesBackgroundPhoto,
  packagesClosingPhoto,
  packagesSupportPhoto,
} from "@/data/packages";
import { packagesPage } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: packagesPage.title,
  description:
    "Connect, Collaborate, Transform and the Executive Leadership Forum: four team experiences, from a two-hour session to a two-day leadership retreat.",
  path: "/packages/",
});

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
