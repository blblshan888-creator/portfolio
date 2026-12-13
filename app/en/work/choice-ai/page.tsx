import type { Metadata } from "next";
import CaseStudy from "../../../components/case-study";

export const metadata: Metadata = { title: "Choice AI | David Portfolio", description: "A published decision assistant MVP built through requirements, rule design, and Vibe Coding." };

export default function EnglishChoiceAIPage() {
  return <CaseStudy locale="en" page="choice-ai" />;
}
