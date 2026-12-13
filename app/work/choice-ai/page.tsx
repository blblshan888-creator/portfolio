import type { Metadata } from "next";
import CaseStudy from "../../components/case-study";

export const metadata: Metadata = {
  title: "Choice AI｜David 个人作品集",
  description: "从需求拆解、规则设计到 Vibe Coding 的已发布决策助手 MVP。",
};

export default function ChoiceAIPage() {
  return <CaseStudy locale="zh" page="choice-ai" />;
}
