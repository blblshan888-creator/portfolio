import CasePlayer from "./case-player";
import { choiceUrl, reportUrl } from "./links";
import StudioHeader, { type Locale } from "./studio-header";

type CaseProps = {
  locale: Locale;
  page: "choice-ai" | "ai-video-evaluation";
};

const choice = {
  zh: {
    title: <>Choice AI<span>.</span></>,
    subtitle: "把一串选项变成一个建议",
    description: <>给出时间、预算和偏好，Choice AI 会推荐<br />一件现在能做的事，并列出执行步骤。</>,
    action: "体验 Choice AI",
    note: "MVP 已发布，尚未做规模化用户验证。",
    heading: "我如何设计推荐规则",
    points: [
      ["输入条件", "先问时间和偏好，再追问会改变选择的关键信息。"],
      ["确认限制", "把预算等硬条件与个人偏好分开，允许用户修改。"],
      ["给出建议", "先排除不符合硬条件的选项，再按偏好排序，给出一个建议和理由。"],
    ],
    summary: "Vibe Coding 与测试迭代",
    details: [
      ["从判断到规则", "例如，用户只有一小时，又想尝试新鲜事。时间是硬条件，算上往返超过一小时的选项先排除；在剩下的选项里，优先推荐有新鲜感的活动。"],
      ["实现与测试", "我用 Vibe Coding 实现了桌面和手机端的输入、确认、推荐流程，数据保存在本机。用空输入、预算边界和偏好冲突等场景反复测试，检查结果是否符合已确认的条件，再调整提示和排序规则。"],
      ["下一步验证", "我会观察用户能否完成一次决策、是否采纳建议，以及下次遇到类似问题时是否再次使用。"],
    ],
    next: "视频评测与成片",
  },
  en: {
    title: <>Choice AI<span>.</span></>,
    subtitle: "One recommendation, not a list",
    description: "Share your time, budget and preferences. Choice AI suggests one thing you can do now and walks you through it.",
    action: "Try Choice AI",
    note: "The MVP is live. It has not yet been tested at scale.",
    heading: "How I designed the recommendation rules",
    points: [
      ["Gather inputs", "Start with time and preferences. Ask follow-up questions only if they could change the decision."],
      ["Confirm limits", "Separate hard limits like budget from preferences and let people edit both."],
      ["Make a suggestion", "Filter out infeasible options, rank the rest by preference and explain the top pick."],
    ],
    summary: "Vibe Coding, testing and iteration",
    details: [
      ["Turning judgment into rules", "Suppose you have one hour and want to try something new. The time limit rules out anything that would take longer, including travel. Novelty helps rank the options left."],
      ["Building and testing", "I used Vibe Coding to build the input, confirmation and recommendation flow for desktop and mobile, with data stored locally. I tested empty inputs, budget limits and conflicting preferences against the confirmed constraints, then refined prompts and ranking rules."],
      ["What to measure next", "I want to see whether people finish a decision, act on the recommendation and return the next time they face a similar choice."],
    ],
    next: "Video evaluation & film",
  },
};

const film = {
  zh: {
    title: <>AI 视频模型<br />评测与创作<span>。</span></>,
    subtitle: null,
    description: <>我用 7 项加权指标评测了 6 个视频模型，<br />再按镜头选模型，制作短片《龙之征服》。</>,
    action: "查看完整飞书评测",
    note: "评测范围：2026 年 7 月的模型版本，指定测试集，人工评分。",
    heading: "三条评测结论",
    points: [
      ["按镜头选模型", "动作戏看运动是否自然，人物特写看角色能否保持一致。"],
      ["批量创作看稳定性", "单个镜头再出彩，角色和风格一旦跳变，就要反复生成。"],
      ["多个模型分工", "先拆分镜头，再匹配模型。用参考图统一风格，最后筛选和剪辑。"],
    ],
    summary: "三层评测框架与分镜示例",
    details: [
      ["基础生成", "看画面质量和提示词遵循度。先检查主体、场景和细节，再核对画面是否呈现了脚本要求的动作。"],
      ["镜头与叙事", "看角色一致性、运动表现和镜头控制。把相邻镜头连起来，检查角色外观、运动方向和镜头衔接。"],
      ["生产可用性", "看音画协同和综合可用性。对需要持续发布内容的创作者，还要考虑反复生成、筛选和返工的成本。"],
      ["《龙之征服》分镜示例 · 00:56", "我把脚本拆成 20–30 个镜头，用参考图统一视觉风格，再按镜头需求生成、筛选和剪辑。以巨龙掠过战场这一镜为例，除了翅膀的形态，还要看振翅与飞行方向是否协调，飞散的碎片是否遮挡主体。"],
    ],
    next: "查看 Choice AI",
  },
  en: {
    title: <>AI Video Models<br />&amp; Filmmaking<span>.</span></>,
    subtitle: null,
    description: "I evaluated six video models across seven weighted metrics, then chose a model for each shot of my short film Dragon Conquest.",
    action: "Read the full Feishu report",
    note: "Human ratings on a fixed test set, using July 2026 model versions.",
    heading: "Three key findings",
    points: [
      ["Choose by shot", "Look for natural movement in action scenes and consistent characters in close-ups."],
      ["Prioritize consistency", "One striking shot means little if changes in character or style force repeated takes."],
      ["Combine models", "Match each shot to a model. Use reference images to unify the style, then select and edit the footage."],
    ],
    summary: "Three evaluation layers and a shot breakdown",
    details: [
      ["Basic generation", "Assess visual quality and prompt adherence. Check the subject, scene and detail, then compare the action on screen with the script."],
      ["Camera and narrative", "Assess character consistency, motion and camera control. Play adjacent shots together to check appearance, screen direction and continuity."],
      ["Production readiness", "Assess audiovisual synchronization and overall usability. For creators publishing regularly, factor in the time spent regenerating, selecting and reworking clips."],
      ["Dragon Conquest · 00:56", "I broke the script into 20–30 shots, used reference images to keep the style consistent, then generated, selected and edited clips. When the dragon sweeps across the battlefield, watch how its wingbeats match its flight path and whether flying debris obscures it."],
    ],
    next: "View Choice AI",
  },
};

export default function CaseStudy({ locale, page }: CaseProps) {
  const zh = locale === "zh";
  const isChoice = page === "choice-ai";
  const copy = (isChoice ? choice : film)[locale];
  const home = zh ? "/" : "/en";
  const nextPage = isChoice ? "ai-video-evaluation" : "choice-ai";

  return (
    <main className="case-page" lang={zh ? "zh-CN" : "en"} id="top">
      <div className="night case-top">
        <StudioHeader locale={locale} page={page} />
        <section className="wrap case-lead" id="main-content">
          <div className="case-intro">
            <small>{zh ? "个人 AI 项目" : "Personal AI Projects"}&emsp;/&emsp;{isChoice ? "02" : "03"}</small>
            <h1 lang={isChoice ? "en" : undefined}>{copy.title}</h1>
            {copy.subtitle && <h2>{copy.subtitle}</h2>}
            <p>{copy.description}</p>
            <a className="primary-action" href={isChoice ? choiceUrl : reportUrl} target="_blank" rel="noopener noreferrer">
              {copy.action} <span aria-hidden="true">↗</span>
            </a>
            <p className="case-note">{copy.note}</p>
          </div>
          {isChoice ? (
            <figure className="case-result">
              {/* The offline HTML mirror serves the original static file without an image optimizer. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/work/choice-ai-result.png" width={1440} height={1107}
                alt={zh ? "Choice AI 推荐结果示例：回家做一道新菜" : "Choice AI recommendation: cook a new dish at home"} />
            </figure>
          ) : (
            <figure className="case-film">
              <CasePlayer locale={locale} />
              <figcaption>
                <a href={reportUrl} target="_blank" rel="noopener noreferrer">
                  {zh ? "视频画质有压缩，高清版请前往" : "The web video is compressed. View the HD version in the "}
                  <span>{zh ? "文档" : "full report"}</span>
                  {zh ? "查看" : "."}
                </a>
              </figcaption>
            </figure>
          )}
        </section>
      </div>
      <section className="wrap case-findings" aria-labelledby="case-findings-title">
        <h2 id="case-findings-title">{copy.heading}</h2>
        <ol className="case-points">
          {copy.points.map(([title, text], i) => (
            <li key={title}>
              <span aria-hidden="true">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <details className="disclosure case-process">
          <summary>{copy.summary}</summary>
          <div className="case-details">
            {copy.details.map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
            {!isChoice && (
              <a href={reportUrl} target="_blank" rel="noopener noreferrer">
                {zh ? "查看完整评分矩阵与测试用例" : "View the scoring matrix and test cases"} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </details>
      </section>
      <footer className="wrap case-footer">
        <a href={home + "#work"}><span aria-hidden="true">←</span> {zh ? "返回 AI 项目" : "AI projects"}</a>
        <a href={(zh ? "" : "/en") + "/work/" + nextPage}>{copy.next} <span aria-hidden="true">→</span></a>
      </footer>
    </main>
  );
}
