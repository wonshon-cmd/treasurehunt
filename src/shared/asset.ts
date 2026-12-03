/** Resolves a file in /public/img so it works both at the site root and in a sub-folder build. */
export const img = (name: string) => `${import.meta.env.BASE_URL}img/${name}`;
