import type { Metadata } from "next";
import { RecruiterTour } from "@/components/demo/RecruiterTour";

export const metadata: Metadata = {
  title: "BriefMail - Recruiter Interactive Showcase & Architecture Tour",
  description:
    "Interactive product tour and architecture walkthrough of BriefMail for recruiters and engineering hiring managers. Test live features with realistic dummy data with zero sign-in friction.",
  alternates: {
    canonical: "https://briefmail.vercel.app/demo",
  },
  openGraph: {
    title: "BriefMail - Recruiter Interactive Showcase & Architecture Tour",
    description:
      "Interactive product tour and architecture walkthrough of BriefMail for recruiters and engineering hiring managers. Built by Anubhav.",
    url: "https://briefmail.vercel.app/demo",
    siteName: "BriefMail",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BriefMail - Recruiter Interactive Showcase",
    description:
      "Interactive product walkthrough and technical architecture of BriefMail. Test live features with zero login required.",
  },
};

export default function DemoPage() {
  return <RecruiterTour />;
}
