export function withRef(url: string, searchParams: URLSearchParams | null): string {
  const ref = searchParams?.get("ref");
  if (!ref) return url;
  try {
    const u = new URL(url, "https://steady30.com");
    u.searchParams.set("ref", ref);
    return u.pathname + (u.search || "");
  } catch {
    return url.includes("?") ? `${url}&ref=${encodeURIComponent(ref)}` : `${url}?ref=${encodeURIComponent(ref)}`;
  }
}
