import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";
import { localImage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Real Estate Development & Agency Services",
  description:
    "Real estate development and agency services in Addis Ababa: we build quality properties and guide clients through buying, selling and renting.",
  alternates: { canonical: "/construction/real-estate" },
};

export default function RealEstatePage() {
  return (
    <ServicePage
      eyebrow="Construction · Real estate"
      title="Real estate development & agency"
      intro="We develop properties that lift their neighbourhoods, and we help you buy, sell or rent with confidence."
      heroImage={localImage({ key: "projects/samuel-bekele-residence", alt: "" })}
      crumbs={[
        { name: "Construction", href: "/construction" },
        { name: "Real estate", href: "/construction/real-estate" },
      ]}
      body={[
        "We develop real estate with expertise, innovation and a close eye on the market, creating properties that change skylines and strengthen communities.",
        "We also work as real estate agents. We guide clients through buying, selling or renting, with personal attention and full support at every step.",
      ]}
      points={["Residential development", "Commercial property", "Buying & selling", "Rentals", "Market guidance", "Builder-backed quality"]}
      image={localImage({ key: "projects/real-estate", alt: "Modern residential property" })}
      interest="Real Estate"
    />
  );
}
