import data from "./links.json";

export type SiteLink = {
  name: string;
  url: string;
  /** Path under `public/`: the site's own favicon, or one drawn for it. */
  icon: string;
  /** Label only; Cloudflare Access does the actual protecting. */
  secure: boolean;
};

// Annotated so a malformed JSON entry fails typecheck instead of silently
// matching no group on /links.
export const links: readonly SiteLink[] = data;
