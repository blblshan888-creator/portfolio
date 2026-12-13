import { scoutUrl } from "./links";
import ProjectCard from "./project-card";
import type { Locale } from "./studio-header";

export default function CreatorScoutCard({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <ProjectCard
      kind="scout"
      image="creator-scout-workspace.png"
      alt={zh ? "Creator Scout 达人筛选界面，示例数据" : "Creator Scout filters with sample data"}
      title="Creator Scout"
      description={zh ? "达人挖掘工作台，先看代表作。" : "Discover creators through their best work."}
    >
      <a href={scoutUrl} target="_blank" rel="noopener noreferrer">
        {zh ? "体验工作台" : "Try the workspace"} <span aria-hidden="true">↗</span>
      </a>
    </ProjectCard>
  );
}
