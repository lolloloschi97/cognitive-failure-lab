/** Percorso di un file in public/media (funziona anche con base relativa / GitHub Pages). */
export const media = (file: string) => `${import.meta.env.BASE_URL}media/${file}`
