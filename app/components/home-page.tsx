import CreatorScoutCard from "./creator-scout-card";
import { choiceUrl, rednoteUrl } from "./links";
import ProjectCard from "./project-card";
import StudioHeader, { type Locale } from "./studio-header";

const jobs = [
  {
    id: "stars",
    zh: ["B 站 · 星计划", "引入 3,000+ 位潜力 UP 主", <>粉丝量孵化指标提升 <b>25 %</b></>],
    en: ["Bilibili · Rising stars", "Recruited 3,000+ emerging creators", <><b>25%</b> lift in the follower growth metric</>],
  },
  {
    id: "douyin",
    zh: ["抖音 · 玩法达人增长", "分层运营激励 2 万+玩法达人", <>玩法贡献累计视频播放量 <b>500 亿+</b></>],
    en: ["Douyin · Creator growth", "Ran tiered incentives for 20K+ trend creators", <><b>50B+</b> total views from trend videos</>],
  },
  {
    id: "kesong",
    zh: ["可颂 · 社区冷启动", "引入 2,000+ 位原创作者", <>累计贡献优质稿件 <b>1 万+</b></>],
    en: ["Kesong · Community", "Onboarded 2,000+ original creators", <><b>10K+</b> high-quality posts in total</>],
  },
  {
    id: "global",
    zh: ["B 站海外 · KOL 运营", "引入 1 万+ 海外 ACG 作者", <>相关视频贡献平台 <b>14 %</b>视频播放量</>],
    en: ["Bilibili · Global KOLs", "Recruited 10K+ international ACG creators", <>Their videos drove <b>14%</b> of platform views</>],
  },
];

const photos = [
  ["01-snow-forest", "雪林与金色树木", "Golden trees in a snowy forest"],
  ["03-river-bridge", "紫红晚霞下的城市桥梁", "City bridge at twilight"],
  ["04-shanghai-skyline", "夕阳下的上海城市天际线", "Shanghai skyline at sunset"],
  ["05-city-contrast", "传统建筑与玻璃幕墙", "Traditional architecture against a glass facade"],
  ["06-balloons", "蓝天下的红白气球", "Red and white balloons against a blue sky"],
  ["08-city-street", "黑白城市街道与住宅", "City streets and homes in black and white"],
];

function Intro({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <div className="night home-top">
      <StudioHeader locale={locale} />
      <section className="wrap hero" id="main-content">
        <div className="intro">
          <div className="profile">
            {zh ? "AI 内容与作者增长" : "Content & creator growth"}
          </div>
          <h1>
            {zh
              ? <>把 <span>AI 能力</span>，<br />变成运营和增长结果<span>。</span></>
              : <>Turning <span>AI</span><br />into creator growth<span>.</span></>}
          </h1>
          <p>
            {zh
              ? <>5+ 年内容与作者运营经验，曾在字节跳动、B 站。<br />把筛选达人、评测视频模型的经验做成 AI 工具和作品。</>
              : "5+ years in content and creator growth at ByteDance and Bilibili. I build AI tools for everyday work."}
          </p>
          <div className="intro-actions">
            <a className="primary-action" href="#work">{zh ? "查看 AI 项目" : "See AI projects"} <span aria-hidden="true">↓</span></a>
            <a href="#contact">{zh ? "和我聊聊" : "Let’s talk"} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="portrait-art">
          <svg className="orbits" aria-hidden="true" viewBox="-60 -10 550 450" fill="none">
            <g stroke="#a7c4ff" strokeOpacity=".34">
              <circle cx="215" cy="215" r="200" />
              <circle cx="215" cy="215" r="223" strokeDasharray="2 3" />
              <path d="M296 32Q326 45 353 68" strokeDasharray="2 4" strokeWidth="2" />
              <path d="M-35 65h8m-4-4v8m0 292v8m-4-4h8M457 65h8m-4-4v8m0 292v8m-4-4h8" />
            </g>
            <circle cx="353" cy="68" r="5" fill="#85adff" stroke="#85adff" strokeOpacity=".16" strokeWidth="12" />
            <path stroke="#6eeee1" strokeWidth="1.4" d="M0 124l31 4m-13-18-5 32M3 135l25-18m-22-4 19 26" />
          </svg>
          <div className="portrait">
            <img src="/images/david-avatar-headshot.jpg" fetchPriority="high" width={1000} height={1000}
              alt={zh ? "David 曹滨山的插画肖像" : "Illustrated portrait of David Cao"} />
          </div>
          <span className="signature" lang="en">David</span>
        </div>
      </section>
    </div>
  );
}

function Projects({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const work = zh ? "/work/" : "/en/work/";

  return (
    <section id="work" className="wrap projects" aria-labelledby="project-title">
      <div className="section-heading">
        <h2 id="project-title">{zh ? "个人 AI 项目" : "AI projects"}</h2>
        {zh && <small>PROJECTS / 03</small>}
      </div>
      <div className="project-grid">
        <CreatorScoutCard locale={locale} />
        <ProjectCard kind="choice" image="choice-ai-home.png"
          alt={zh ? "Choice AI 时间与偏好选择页" : "Choice AI time and preference controls"}
          title="Choice AI" description={zh ? "按时间和预算推荐一项活动。" : "One plan for your time and budget."}>
          <a href={choiceUrl} target="_blank" rel="noopener noreferrer">
            {zh ? "体验应用" : "Try app"} <span aria-hidden="true">↗</span>
          </a>
          <a href={work + "choice-ai"}>{zh ? "查看案例" : "Case study"} <span aria-hidden="true">→</span></a>
        </ProjectCard>
        <ProjectCard kind="video" image="dragon-flight.jpg"
          alt={zh ? "《龙之征服》中巨龙掠过战场" : "A dragon flies over the battlefield in Dragon Conquest"}
          title={zh ? "AI 视频模型评测与创作" : "AI video evaluation"}
          description={zh ? <><span>6 个模型 · 7 项指标</span> · <span>《龙之征服》</span></> : "6 models, 7 criteria, 1 short film."}>
          <a href={work + "ai-video-evaluation"}>{zh ? "查看评测与成片" : "Report & film"} <span aria-hidden="true">→</span></a>
        </ProjectCard>
      </div>
    </section>
  );
}

function Experience({ locale }: { locale: Locale }) {
  return (
    <section id="experience" className="wrap experience" aria-labelledby="experience-title">
      <div className="section-heading">
        <h2 id="experience-title">{locale === "zh" ? "工作经历" : "Experience"}</h2>
        {locale === "zh" && <small>EXPERIENCE</small>}
      </div>
      {jobs.map((job) => {
        const [title, responsibility, result] = job[locale];
        return (
          <article className="job" key={job.id}>
            <h3>{title}</h3>
            <p>{responsibility}</p>
            <strong>{result}</strong>
          </article>
        );
      })}
    </section>
  );
}

function Contact({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <footer className="night contact" id="contact">
      <div className="wrap">
        <div className="contact-main">
          <h2>{zh ? "欢迎一起聊聊" : "Let’s talk"}<span>{zh ? "。" : "."}</span></h2>
          <div className="contact-links">
            <a href="mailto:18602172142@163.com">18602172142@163.com <span aria-hidden="true">↗</span></a>
            <a href="tel:+8618602172142">{zh ? "（+86）" : "(+86) "}186 0217 2142 <span aria-hidden="true">↗</span></a>
            <a href={rednoteUrl} target="_blank" rel="noopener noreferrer">
              {zh ? "小红书主页" : "RedNote profile"} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="extras">
          <details className="disclosure photography">
            <summary>{zh ? "摄影作品" : "Photography"}</summary>
            <div id="aesthetic" className="gallery">
              {photos.map(([file, cn, en]) => (
                <img key={file} src={"/images/photography/" + file + ".jpg"} alt={zh ? cn : en} loading="lazy" />
              ))}
            </div>
          </details>
          <a href="#top">{zh ? "回到顶部" : "Top"} <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <main lang={locale === "zh" ? "zh-CN" : "en"} id="top">
      <Intro locale={locale} />
      <Projects locale={locale} />
      <Experience locale={locale} />
      <Contact locale={locale} />
    </main>
  );
}
