import type { Metadata } from "next";
import { SkillsExplorer } from "@/components/skills/SkillsExplorer";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Interactive technical stack across Languages, ML/DL, Computer Vision & GenAI, Backend & Data, MLOps & Cloud, and Embedded/IoT.",
};

export default function SkillsPage() {
  return <SkillsExplorer />;
}
