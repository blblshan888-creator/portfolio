import type { Metadata } from "next";
import CaseStudy from "../../../components/case-study";

export const metadata: Metadata = { title: "AI Video Model Evaluation & Creation | David Portfolio", description: "An evaluation of 6 AI video models across 7 metrics, followed by a multi-shot content workflow." };

export default function EnglishVideoPage() {
  return <CaseStudy locale="en" page="ai-video-evaluation" />;
}
