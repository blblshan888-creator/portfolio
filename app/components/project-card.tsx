import type { ReactNode } from "react";

type ProjectCardProps = {
  kind: "scout" | "choice" | "video";
  image: string;
  alt: string;
  title: string;
  description: ReactNode;
  children: ReactNode;
};

export default function ProjectCard({ kind, image, alt, title, description, children }: ProjectCardProps) {
  return (
    <article className={"work-card work-card-" + kind}>
      <div className="project-thumb">
        <img src={"/images/work/" + image} alt={alt} />
      </div>
      <div className="project-caption">
        <h3 lang={kind === "video" ? undefined : "en"}>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="project-actions">{children}</div>
    </article>
  );
}
