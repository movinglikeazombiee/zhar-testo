/**
 * Address of a file from public/. The site is served from a subfolder (`base` in vite.config.ts),
 * so a path starting with "/" would point outside of it.
 */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
