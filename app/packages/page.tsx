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
  description:
    "Connect, Collaborate, Transform, and the Executive Leadership Forum. Four package depths from a short session to a full retreat.",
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
