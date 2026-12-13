import type { Metadata } from "next";
import CaseStudy from "../../components/case-study";

export const metadata: Metadata = {
  title: "AI 视频模型评测与创作｜David 个人作品集",
  description: "6 个 AI 视频模型、7 项指标与多分镜内容创作实践。",
};

export default function AIVideoEvaluationPage() {
  return <CaseStudy locale="zh" page="ai-video-evaluation" />;
}
