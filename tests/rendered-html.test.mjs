import assert from "node:assert/strict";
import test from "node:test";

const scoutUrl = "https://scout-release.davidcaobinshan.com/";
const choiceUrl = "https://choice.davidcaobinshan.com/choose";
const reportUrl = "https://my.feishu.cn/wiki/WoAmwxwXpiXvmIk74rwceYNVncg?from=from_copylink";

async function render(path) {
  const { default: worker } = await import("../dist/server/index.js");
  const response = await worker.fetch(
    new Request(new URL(path, "http://localhost"), {
      headers: { accept: "text/html" },
    }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  // Only check the rendered HTML, not a copy of its content in the RSC payload.
  return (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

const homepages = [
  {
    path: "/",
    sectionTitle: "个人 AI 项目",
    projectTitles: ["Creator Scout", "Choice AI", "AI 视频模型评测与创作"],
    action: "体验工作台",
  },
  {
    path: "/en",
    sectionTitle: "AI projects",
    projectTitles: ["Creator Scout", "Choice AI", "AI video evaluation"],
    action: "Try the workspace",
  },
];

function visibleText(markup) {
  return markup.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]*>/g, "")
    .replaceAll("&amp;", "&").replace(/\s+/g, " ").trim();
}

function hrefs(markup) {
  return Array.from(markup.matchAll(/<a\b[^>]*\shref="([^"]*)"/gi), (match) => match[1]);
}

function withoutProcess(html) {
  const panels = html.match(/<details\b[^>]*>[\s\S]*?<\/details>/gi) ?? [];
  assert.ok(panels.length, "Missing expandable process");
  for (const panel of panels) {
    assert.doesNotMatch(panel, /^<details\b[^>]*\sopen(?:\s|=|>)/i);
    const summary = panel.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/i);
    assert.ok(summary && visibleText(summary[1]), "Missing process label");
    assert.ok(visibleText(panel.replace(summary[0], "")), "Missing process content");
    html = html.replace(panel, "");
  }
  return html;
}

for (const { path, sectionTitle, projectTitles, action } of homepages) {
  const prefix = path === "/" ? "" : "/en";
  const other = prefix ? "" : "/en";
  const choice = prefix + "/work/choice-ai";
  const video = prefix + "/work/ai-video-evaluation";

  test(path + " renders ordered projects, their actions and approved photos", async () => {
    const html = await render(path);
    assert.ok(hrefs(html).includes(other || "/"), "Missing language switch");
    assert.doesNotMatch(html, /<video\b|<link\b[^>]*\sas="video"|href="[^"]*\.pdf\b/i);
    assert.doesNotMatch(html, /bonjour|20\d{2}\.\d{2}\s*–/i);
    assert.ok(hrefs(html).includes("tel:+8618602172142"));
    assert.match(html, prefix ? /RedNote profile/ : /小红书主页/);
    assert.equal(hrefs(html).filter((url) => url === "https://xhslink.cn/m/86L73Xp4D18").length, 1);
    const photos = html.matchAll(/<img\b[^>]*\ssrc="\/images\/photography\/(\d+)-/gi);
    assert.deepEqual(Array.from(photos, (m) => m[1]).sort(), ["01", "03", "04", "05", "06", "08"]);

    const section = html.match(/<section\b[^>]*\bid="work"[^>]*>([\s\S]*?)<\/section>/i)?.[1];
    assert.ok(section, "Missing the projects section");
    assert.equal(visibleText(section.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i)?.[1] ?? ""), sectionTitle);

    const cards = section.match(/<article\b[^>]*>[\s\S]*?<\/article>/gi) ?? [];
    const titles = cards.map((card) => visibleText(card.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i)?.[1] ?? ""));
    assert.deepEqual(titles, projectTitles);
    const [scoutCard, choiceCard, videoCard] = cards;
    assert.deepEqual(hrefs(scoutCard), [scoutUrl]);
    const label = scoutCard.match(/<a\b[^>]*>([\s\S]*?)<\/a>/i)?.[1] ?? "";
    assert.equal(visibleText(label).replace(/\s*↗$/, ""), action);
    assert.deepEqual(hrefs(choiceCard).sort(), [choiceUrl, choice].sort());
    assert.deepEqual(hrefs(videoCard), [video]);
  });

  for (const route of [choice, video]) {
    test(route + " keeps results accessible before expanding the process", async () => {
      const primary = withoutProcess(await render(route));
      const links = hrefs(primary);
      assert.ok(links.includes(path + "#work"), "Missing localized back link");
      assert.ok(links.includes(other + route.slice(prefix.length)), "Missing case language switch");
      if (route === choice) {
        assert.ok(links.includes(choiceUrl), "Missing live Choice AI link");
        assert.match(primary, /<img\b[^>]*\ssrc="\/images\/work\/choice-ai-/i);
      } else {
        assert.ok(links.includes(reportUrl), "Missing full evaluation link");
        const player = primary.match(/<video\b[^>]*>[\s\S]*?<\/video>/i)?.[0] ?? "";
        assert.match(player, /^<video\b[^>]*\scontrols\b/i);
        assert.doesNotMatch(player, /\sautoplay\b/i);
        assert.match(player, /\spreload="metadata"/i);
        assert.match(player, /\sposter="[^"]+"/i);
        assert.match(player, /\ssrc="\/videos\/dragon-conquest-web\.m4v"/i);
        assert.match(player, /<track\b[^>]*\ssrc="\/videos\/dragon-conquest-captions\.vtt"/i);
      }
    });
  }
}
