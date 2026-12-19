import { getDictionary } from "@/src/i18n";
import { profile } from "@/src/data/profile";
import { cases } from "@/src/data/cases";
import { jobs } from "@/src/data/experience";
import { certificateYears, verifyUrl } from "@/src/data/certificates";
import { abs } from "@/src/lib/seo";
import { DEFAULT_PRICE, categories, categoryPath, landingPath, landings, serviceArea, workFormats } from "@/src/data/services";
import { uniqueSkills } from "@/src/components/sections/Skills";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain-Markdown summary for AI assistants and answer engines (GEO).
 * Built from the same i18n + data files as the pages, so it never drifts from the site.
 */
export function GET() {
  const t = getDictionary();
  const h = t.home;
  const lines: string[] = [];
  const add = (...l: string[]) => lines.push(...l);

  add(
    `# ${profile.name} — ${h.hero.title} ${h.hero.titleShine}`,
    "",
    `Також: ${profile.alternateNames.join(", ")}. Це одна й та сама людина.`,
    "",
    `> ${h.hero.lead}`,
    "",
    `Сайт: ${abs("/")} · Послуги: ${abs("/services")} · CV: ${abs("/cv")} · Менторство: ${abs("/mentoring")}`,
    "",
    "## Контакти",
    `- Telegram: ${profile.telegramHandle} (${profile.telegram}) — найшвидший спосіб`,
    `- Телефон: ${profile.phoneDisplay}`,
    `- Email: ${profile.email}`,
    `- ${h.contact.reply}`,
    "",
    "## Послуги (ціни договірні, орієнтовні «від»)",
    ...h.services.items.map((s) => `- ${s.title} — ${s.price}. ${s.text}`),
    "",
    "## Напрямки послуг",
    `${serviceArea.remote} Виїзд: ${serviceArea.localities.join(", ")}. ${serviceArea.schedule}`,
    "",
    ...categories.flatMap((c) => {
      const price = c.prices.filter((p) => p.price !== DEFAULT_PRICE).map((p) => `${p.title} — ${p.price}`);
      return [
        `### ${c.title} (${abs(categoryPath(c.slug))})`,
        c.lead,
        `- Формат: ${c.formats.map((f) => workFormats[f].title).join(", ")}`,
        `- Вартість: ${price.length ? price.join("; ") : DEFAULT_PRICE}`,
        `- Роботи: ${c.items.join(", ")}`,
        "",
      ];
    }),
    "Окремі сторінки популярних послуг:",
    ...landings.map((l) => `- ${l.title}: ${abs(landingPath(l))}`),
    "",
    `## ${h.process.title}`,
    ...h.process.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`),
    "",
    "## Роботи",
  );
  for (const c of cases) {
    const it = h.cases.items[c.id];
    add(`### ${it.name} (${c.url})`, `- ${h.cases.task}: ${it.task}`, `- ${h.cases.done}: ${it.done}`, "");
  }
  add("## Часті питання", ...h.faq.items.map((f) => `- ${f.q} ${f.a}`), "", "## CV", t.about.lead, "", `Навички: ${uniqueSkills(t).join(", ")}.`, "");
  for (const j of jobs) {
    const job = t.experience.jobs[j.id];
    const period = "period" in job ? ` · ${job.period}` : "";
    add(`- ${job.role}, ${job.company}${period}`);
  }
  add("", "Сертифікати SoftServe Academy:");
  for (const c of certificateYears.flatMap((y) => y.items)) {
    add(`- ${t.certificates.items[c.id].title}, ${t.certificates.items[c.id].date}. Перевірка: ${verifyUrl(c)}`);
  }
  add(
    "",
    `## ${t.mentoring.title}`,
    t.mentoring.lead,
    ...t.mentoring.plans.map((p) => `- ${p.title} — ${p.price}`),
    `- ${t.mentoring.schedule}`,
    "",
  );

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
