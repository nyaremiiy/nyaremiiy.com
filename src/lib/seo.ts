import { getDictionary } from "@/src/i18n";
import { profile, siteUrl } from "@/src/data/profile";
import { cases } from "@/src/data/cases";
import { jobs } from "@/src/data/experience";
import { certificateYears, verifyUrl } from "@/src/data/certificates";
import { skillGroups } from "@/src/data/skills";
import { mentoringPlans } from "@/src/data/mentoring";
import { categories, categoryPath, serviceArea, DEFAULT_PRICE, type FormatId, type ServicePageData } from "@/src/data/services";

/** Absolute URL for a path on this site. */
export const abs = (path: string) => new URL(path, siteUrl).toString();

const personId = abs("/#person");
const businessId = abs("/#business");
const websiteId = abs("/#website");

/** Every skill tag once (for `knowsAbout`). */
export function allSkills() {
  const t = getDictionary();
  return [...new Set(skillGroups.flatMap((g) => t.skills.groups[g.id].tags))];
}

/** "від 8 000 грн" → 8000 */
const priceNumber = (text: string) => Number(text.replace(/[^\d]/g, "")) || undefined;

function person() {
  const t = getDictionary();
  return {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    alternateName: profile.alternateNames,
    givenName: "Nazar",
    familyName: "Yaremiiy",
    jobTitle: "Software Engineer",
    description: t.footer.tagline,
    url: abs("/cv"),
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    sameAs: [profile.linkedin, profile.github, profile.telegram],
    knowsLanguage: ["uk", "en"],
    knowsAbout: allSkills(),
    worksFor: { "@type": "Organization", name: "INIT Energy", url: "https://init.energy/" },
  };
}

/** Home › … › page (shown as a path instead of a raw URL in results). */
export type Crumb = { name: string; path: string };
const crumbList = (path: string, trail: Crumb[]) => ({
  "@type": "BreadcrumbList",
  "@id": abs(`${path}#breadcrumbs`),
  itemListElement: [{ name: profile.name, path: "/" }, ...trail].map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: abs(c.path),
  })),
});
const breadcrumbs = (path: string, name: string) => crumbList(path, [{ name, path }]);

/**
 * Where a service is provided: the towns I travel to (on-site formats) and/or the whole
 * of Ukraine (remote). One list, no per-city duplicate pages.
 */
export function areaServed(formats: FormatId[] = ["onsite", "remote"]) {
  const local = formats.includes("onsite")
    ? [
        ...serviceArea.cities.map((name) => ({ "@type": "City", name })),
        { "@type": "AdministrativeArea", name: "Яворівський район, Львівська область" },
      ]
    : [];
  const country = formats.includes("remote") || local.length === 0 ? [{ "@type": "Country", name: "Україна" }] : [];
  return [...local, ...country];
}

const website = () => ({
  "@type": "WebSite",
  "@id": websiteId,
  url: abs("/"),
  name: profile.name,
  inLanguage: "uk-UA",
  publisher: { "@id": personId },
});

/** Home: the services business (offers with "from" prices), its work and the person behind it. */
export function buildHomeJsonLd() {
  const t = getDictionary();
  const sv = t.home.services;
  const business = {
    "@type": "ProfessionalService",
    "@id": businessId,
    name: `${profile.name} — ${t.home.hero.title} ${t.home.hero.titleShine}`,
    description: t.meta.description,
    url: abs("/"),
    image: abs("/og.png"),
    email: profile.email,
    telephone: profile.phone,
    areaServed: areaServed(),
    address: { "@type": "PostalAddress", addressRegion: "Львівська область", addressCountry: "UA" },
    // lowest one-off project price (monthly support is not a project price)
    priceRange: `від ${Math.min(...sv.items.filter((it) => !it.price.includes("/міс")).map((it) => priceNumber(it.price) ?? Infinity)).toLocaleString("uk-UA")} грн`,
    currenciesAccepted: "UAH",
    knowsLanguage: ["uk", "en"],
    founder: { "@id": personId },
    sameAs: [profile.telegram, profile.linkedin, profile.github],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: sv.title,
      itemListElement: [
        ...sv.items.map((it) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: it.title, description: it.text, provider: { "@id": businessId } },
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: priceNumber(it.price),
          priceCurrency: "UAH",
          ...(it.price.includes("/міс") ? { unitText: "MONTH" } : {}),
        },
      })),
        // every direction, linked to its own page
        ...categories.map((c) => ({
          "@type": "Offer",
          itemOffered: { "@id": abs(`${categoryPath(c.slug)}#service`) },
        })),
      ],
    },
  };
  const work = cases.map((c) => ({
    "@type": "CreativeWork",
    "@id": abs(`/#case-${c.id}`),
    name: t.home.cases.items[c.id].name,
    description: t.home.cases.items[c.id].done,
    url: c.url,
    image: abs(c.image),
    creator: { "@id": personId },
  }));
  const faq = {
    "@type": "FAQPage",
    "@id": abs("/#faq"),
    mainEntity: t.home.faq.items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [website(), { "@type": "WebPage", "@id": abs("/#page"), url: abs("/"), name: t.meta.title, description: t.meta.description, inLanguage: "uk-UA", isPartOf: { "@id": websiteId }, about: { "@id": businessId } }, business, person(), ...work, faq],
  };
}

/** /cv: profile page with credentials and employment history. */
export function buildCvJsonLd() {
  const t = getDictionary();
  const certs = certificateYears.flatMap((y) => y.items);
  return {
    "@context": "https://schema.org",
    "@graph": [
      website(),
      {
        "@type": "ProfilePage",
        "@id": abs("/cv#page"),
        url: abs("/cv"),
        name: t.meta.cvTitle,
        description: t.meta.cvDescription,
        inLanguage: "uk-UA",
        isPartOf: { "@id": websiteId },
        breadcrumb: { "@id": abs("/cv#breadcrumbs") },
        mainEntity: { "@id": personId },
      },
      breadcrumbs("/cv", t.nav.cv),
      {
        ...person(),
        hasCredential: certs.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: t.certificates.items[c.id].title,
          credentialCategory: "certificate",
          dateCreated: c.date,
          identifier: `${c.series} № ${c.number}/${c.year}`,
          url: verifyUrl(c),
          recognizedBy: { "@type": "Organization", name: "SoftServe Academy", url: "https://career.softserveinc.com/" },
        })),
      },
      {
        "@type": "ItemList",
        name: t.experience.title,
        itemListElement: jobs.map((j, i) => {
          const job = t.experience.jobs[j.id];
          return {
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "EmployeeRole",
              roleName: job.role,
              ...(j.start ? { startDate: j.start } : {}),
              ...(j.end ? { endDate: j.end } : {}),
              worksFor: { "@type": "Organization", name: job.company, ...(j.orgUrl ? { url: j.orgUrl } : {}) },
            },
          };
        }),
      },
    ],
  };
}

/** /mentoring: the lessons as a service with two priced offers. */
export function buildMentoringJsonLd() {
  const t = getDictionary();
  const m = t.mentoring;
  return {
    "@context": "https://schema.org",
    "@graph": [
      website(),
      {
        "@type": "WebPage",
        "@id": abs("/mentoring#page"),
        url: abs("/mentoring"),
        name: t.meta.mentoringTitle,
        description: t.meta.mentoringDescription,
        inLanguage: "uk-UA",
        isPartOf: { "@id": websiteId },
        breadcrumb: { "@id": abs("/mentoring#breadcrumbs") },
        mainEntity: { "@id": abs("/mentoring#service") },
      },
      breadcrumbs("/mentoring", t.nav.mentoring),
      {
        "@type": "Service",
        "@id": abs("/mentoring#service"),
        name: m.title,
        serviceType: "Programming lessons",
        description: m.lead,
        url: abs("/mentoring"),
        provider: { "@id": personId },
        offers: mentoringPlans.map((plan, i) => ({
          "@type": "Offer",
          name: m.plans[i].title,
          description: m.plans[i].text,
          price: plan.price,
          priceCurrency: plan.currency,
        })),
      },
      person(),
    ],
  };
}

/** knowsAbout for the person: skills plus the service directions. */
function personWithServices() {
  return { ...person(), knowsAbout: [...allSkills(), ...categories.map((c) => c.title)] };
}

function serviceNode(page: ServicePageData, path: string, category?: string) {
  const priced = page.prices.filter((p) => p.price !== DEFAULT_PRICE);
  return {
    "@type": "Service",
    "@id": abs(`${path}#service`),
    name: page.title,
    serviceType: page.title,
    ...(category ? { category } : {}),
    description: page.metaDescription,
    url: abs(path),
    provider: { "@id": personId },
    areaServed: areaServed(page.formats),
    availableLanguage: ["uk"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: page.title,
      itemListElement: page.items.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
    ...(priced.length
      ? {
          offers: priced.map((p) => ({
            "@type": "Offer",
            name: p.title,
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: priceNumber(p.price),
              priceCurrency: "UAH",
              ...(p.price.includes("/міс") ? { unitText: "MONTH" } : {}),
            },
          })),
        }
      : {}),
  };
}

/** /services/<category> and /services/<category>/<landing>. */
export function buildServiceJsonLd(page: ServicePageData, path: string, trail: Crumb[], category?: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      website(),
      {
        "@type": "WebPage",
        "@id": abs(`${path}#page`),
        url: abs(path),
        name: page.metaTitle,
        description: page.metaDescription,
        inLanguage: "uk-UA",
        isPartOf: { "@id": websiteId },
        breadcrumb: { "@id": abs(`${path}#breadcrumbs`) },
        mainEntity: { "@id": abs(`${path}#service`) },
      },
      crumbList(path, trail),
      serviceNode(page, path, category),
      {
        "@type": "FAQPage",
        "@id": abs(`${path}#faq`),
        mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      personWithServices(),
    ],
  };
}

/** /services: the list of directions. */
export function buildServicesIndexJsonLd() {
  const t = getDictionary();
  const path = "/services";
  return {
    "@context": "https://schema.org",
    "@graph": [
      website(),
      {
        "@type": "CollectionPage",
        "@id": abs(`${path}#page`),
        url: abs(path),
        name: t.meta.servicesTitle,
        description: t.meta.servicesDescription,
        inLanguage: "uk-UA",
        isPartOf: { "@id": websiteId },
        breadcrumb: { "@id": abs(`${path}#breadcrumbs`) },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: categories.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.title,
            url: abs(categoryPath(c.slug)),
          })),
        },
      },
      breadcrumbs(path, t.nav.services),
      personWithServices(),
    ],
  };
}
