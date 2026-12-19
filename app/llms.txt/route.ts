import { getDictionary } from "@/src/i18n";
import { profile } from "@/src/data/profile";
import { cases } from "@/src/data/cases";
import { jobs } from "@/src/data/experience";
import { certificateYears, verifyUrl } from "@/src/data/certificates";
import { abs } from "@/src/lib/seo";
import { NEGOTIABLE, formatPrice, isNegotiable, prices, type PriceId } from "@/src/data/prices";
import { locationPath, locations } from "@/src/data/locations";
import { categories, categoryPath, landingPath, landings, serviceArea, workFormats } from "@/src/data/services";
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
    `Сайт: ${abs("/")} · Послуги: ${abs("/services")} · Де працюю: ${abs("/locations")} · CV: ${abs("/cv")} · Менторство: ${abs("/mentoring")}`,
    "",
    "## Коротко",
    `- Хто: ${profile.name} (Назар Яремій), інженер-програміст, Software Engineer в INIT Energy (з 2025 року).`,
    `- Що робить: ${categories.map((c) => c.title.toLowerCase()).join(", ")}.`,
    `- Головний напрямок: сайти, інтернет-магазини, Telegram-боти й автоматизація для бізнесу.`,
    `- Де: виїзд — ${serviceArea.localities.join(", ")} (Львівська область); ${serviceArea.remote.toLowerCase()}`,
    `- Технології: Next.js, React, TypeScript, Node.js, PHP, Python, PostgreSQL, MariaDB, Odoo, Docker, Nginx, Linux, Arduino, ESP32, Home Assistant.`,
    `- Реалізовані проєкти: ${cases.map((c) => `${h.cases.items[c.id].name} (${c.url})`).join(", ")}.`,
    `- Зв'язок: Telegram ${profile.telegramHandle}, телефон ${profile.phoneDisplay}, email ${profile.email}.`,
    "",
    "## Контакти",
    `- Telegram: ${profile.telegramHandle} (${profile.telegram}) — найшвидший спосіб`,
    `- Телефон: ${profile.phoneDisplay}`,
    `- Email: ${profile.email}`,
    `- ${h.contact.reply}`,
    "",
    "## Послуги (ціни договірні, орієнтовні «від»)",
    ...h.services.items.map((s) => `- ${s.title} — ${formatPrice(prices[s.priceId as PriceId])}. ${s.text}`),
    "",
    "## Напрямки послуг",
    `${serviceArea.remote} Виїзд: ${serviceArea.localities.join(", ")}. ${serviceArea.schedule}`,
    "",
    ...categories.flatMap((c) => {
      const price = c.prices.filter((p) => !isNegotiable(p.price)).map((p) => `${p.title} — ${formatPrice(p.price)}`);
      return [
        `### ${c.title} (${abs(categoryPath(c.slug))})`,
        c.lead,
        `- Формат: ${c.formats.map((f) => workFormats[f].title).join(", ")}`,
        `- Вартість: ${price.length ? price.join("; ") : formatPrice(NEGOTIABLE)}`,
        `- Роботи: ${c.items.join(", ")}`,
        "",
      ];
    }),
    "Окремі сторінки популярних послуг:",
    ...landings.map((l) => `- ${l.title}: ${abs(landingPath(l))}`),
    "",
    "## Де працюю (виїзд)",
    ...locations.flatMap((l) => [`### ${l.name} (${abs(locationPath(l.slug))})`, l.lead, ...l.visit.map((v) => `- ${v}`), ""]),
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
