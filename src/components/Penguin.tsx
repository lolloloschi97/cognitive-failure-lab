export function Penguin({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 60 66" aria-label="Pinguino sul cruscotto">
      <ellipse cx="30" cy="62" rx="14" ry="2.5" fill="#000" opacity=".25" />
      <path d="M30 4c-10 0-16 9-16 22 0 14 5 32 16 32s16-18 16-32C46 13 40 4 30 4z" fill="#0f1b2e" />
      <path d="M30 20c-6 0-10 8-10 18 0 9 4 18 10 18s10-9 10-18c0-10-4-18-10-18z" fill="#f3f5f8" />
      <circle cx="24.5" cy="19" r="2.8" fill="#fff" /><circle cx="35.5" cy="19" r="2.8" fill="#fff" />
      <circle cx="25" cy="19.4" r="1.2" fill="#0f1b2e" /><circle cx="35" cy="19.4" r="1.2" fill="#0f1b2e" />
      <path d="M26.5 23.5 30 28l3.5-4.5z" fill="#f0a020" />
      <path d="M14 30c-5 4-6 12-4 16 3-1 6-6 7-12zM46 30c5 4 6 12 4 16-3-1-6-6-7-12z" fill="#0f1b2e" />
      <path d="M22 58c-2 3-5 4-8 3 1-3 5-4 8-3zM38 58c2 3 5 4 8 3-1-3-5-4-8-3z" fill="#f0a020" />
    </svg>
  )
}
