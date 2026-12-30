import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Saransh Jajoo for AI/ML engineering roles, computer vision, MLOps, and embedded IoT collaborations.",
};

export default function ContactPage() {
  return <ContactSection />;
}
