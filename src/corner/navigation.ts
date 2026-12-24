/** next/navigation, outside Next.js: these pages open with a fresh load, so the address never changes under one. */
export const usePathname = () => window.location.pathname;
