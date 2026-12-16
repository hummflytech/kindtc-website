import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";
import { localImage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Building Maintenance Services",
  description:
    "Comprehensive building maintenance in Addis Ababa: routine inspections, preventive care, timely repairs and emergency support to protect your property.",
  alternates: { canonical: "/construction/maintenance" },
};

export default function MaintenancePage() {
  return (
    <ServicePage
      eyebrow="Construction · Maintenance"
      title="Building maintenance"
      intro="We keep your property safe, working and looking its best, so you don't have to."
      heroImage={localImage({ key: "projects/muhaba-shemsu-residence", alt: "" })}
      crumbs={[
        { name: "Construction", href: "/construction" },
        { name: "Maintenance", href: "/construction/maintenance" },
      ]}
      body={[
        "Our maintenance service keeps your property in top condition. We handle routine inspections, preventive care, timely repairs and emergency support.",
        "We look after your building's safety, function and appearance to protect your investment and give you and your occupants peace of mind.",
      ]}
      points={["Routine inspections", "Preventive maintenance", "Timely repairs", "Emergency support", "Facade & cleaning (via Dika General Trading)", "Single point of contact"]}
      image={localImage({ key: "projects/maintenance", alt: "Maintenance technician at work" })}
      interest="Construction"
    />
  );
}
