import { STATIC_PAGES } from "../data/pages";
import { DEPARTMENT_METADATA } from "../data/departmentsData";
import { ALL_LEADERSHIP_MEMBERS } from "../data/managementData";
import { urlFor, type RouteMeta } from "./routeMeta";

import { HOME_INTRO } from "./searchCopy";

const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const text = (value: string) => escape(value.replace(/\*\*/g, ""));
const paragraph = (value?: string) => value ? `<p>${text(value)}</p>` : "";
const list = (items?: string[]) => items?.length ? `<ul>${items.map((item) => `<li>${text(item)}</li>`).join("")}</ul>` : "";
const link = (name: string, path: string) => {
  const [, pathname, suffix] = path.match(/^([^?#]*)(.*)$/) ?? [];
  const href = pathname?.startsWith("/") && !pathname.startsWith("//")
    ? urlFor(pathname.replace(/\/+$/, "") || "/") + suffix
    : path;
  return `<a href="${escape(href)}">${text(name)}</a>`;
};

export function staticPageHtml(meta: RouteMeta) {
  const page = STATIC_PAGES[meta.path];
  const department = Object.entries(DEPARTMENT_METADATA).find(([id]) => meta.path === `/departments/${id}`)?.[1];
  const member = ALL_LEADERSHIP_MEMBERS.find(({ id }) => meta.path === `/leadership/${id}`);
  const home = meta.path === "/";
  const title = home ? HOME_INTRO.title : page?.title ?? meta.title.replace(/ \| AIMS Hyderabad$/, "");
  const intro = home ? HOME_INTRO.description : page?.subtitle ?? department?.description ?? meta.description;
  const sections = page?.sections ?? department?.details?.sections ?? [];
  const links = home ? HOME_INTRO.links : page?.quickLinks ?? [];
  return [
    "<main>",
    `<h1>${text(title)}</h1>`,
    paragraph(intro),
    ...sections.map((section) => [
      section.title ? `<h2>${text(section.title)}</h2>` : "",
      paragraph(section.subtitle),
      ...[section.content ?? []].flat().map(paragraph),
      list(section.bullets),
    ].join("")),
    ...(member?.profile?.bio ?? []).map(paragraph),
    ...(page?.cardsTitle ? [`<h2>${text(page.cardsTitle)}</h2>`] : []),
    paragraph(page?.cardsSubtitle),
    ...(page?.cards ?? []).map((card) => [
      `<h${page?.cardsTitle ? 3 : 2}>${text(card.name)}</h${page?.cardsTitle ? 3 : 2}>`,
      paragraph(card.meta), paragraph(card.description), list(card.bullets),
      card.link ? link(card.link.label, card.link.path) : "",
    ].join("")),
    ...(links.length ? [`<nav aria-label="Related pages"><ul>${links.map(({ name, path }) => `<li>${link(name, path)}</li>`).join("")}</ul></nav>`] : []),
    page?.cta ? `<p>${link(page.cta.label, page.cta.path)}</p>` : "",
    "</main>",
  ].join("\n");
}
