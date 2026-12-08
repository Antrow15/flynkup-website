/** True for same-page or home hash targets like `#features` or `/#features`. */
export function isInPageHashLink(href: string): boolean {
  if (!href) return false;
  if (href.startsWith("#")) return true;
  try {
    const url = new URL(href, "https://flynkup.local");
    return Boolean(url.hash) && (url.pathname === "/" || url.pathname === "");
  } catch {
    return href.includes("#");
  }
}

export function getHashFromHref(href: string): string | null {
  if (href.startsWith("#")) return href;
  const idx = href.indexOf("#");
  if (idx === -1) return null;
  return href.slice(idx);
}

export function scrollToHash(hash: string, behavior: ScrollBehavior = "smooth") {
  const id = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!id) {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior, block: "start" });
  }
}
