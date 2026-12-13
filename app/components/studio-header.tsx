import LanguageSwitcher from "./language-switcher";

export type Locale = "zh" | "en";

type HeaderProps = {
  locale: Locale;
  page?: "choice-ai" | "ai-video-evaluation";
};

export default function StudioHeader({ locale, page }: HeaderProps) {
  const zh = locale === "zh";
  const home = zh ? "/" : "/en";
  const path = page ? "/work/" + page : "";

  return (
    <header className="studio-header wrap">
      <a className="skip-link" href="#main-content">{zh ? "跳到正文" : "Skip to content"}</a>
      <a className="brand" href={page ? home : "#top"} aria-label={zh ? "David，首页" : "David, home"}>
        <b lang="en">David</b>
      </a>
      {!page && (
        <nav aria-label={zh ? "主要导航" : "Main navigation"}>
          <a href="#work">{zh ? "AI 项目" : "AI projects"}</a>
          <a href="#experience">{zh ? "工作经历" : "Experience"}</a>
          <a href="#aesthetic">{zh ? "摄影审美" : "Photos"}</a>
        </nav>
      )}
      <div className="header-tools">
        <LanguageSwitcher current={locale} zhHref={path || "/"} enHref={"/en" + path} />
        {page ? (
          <a className="header-action return-link" href={home + "#work"}>
            <span aria-hidden="true">←</span>{zh ? "返回项目" : "Projects"}
          </a>
        ) : (
          <a className="header-action" href="#contact">
            {zh ? "联系我" : "Contact"}<span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </header>
  );
}
