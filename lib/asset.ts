/** Préfixe un chemin de /public avec le basePath (le site peut vivre dans un sous-dossier, ex. GitHub Pages). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
