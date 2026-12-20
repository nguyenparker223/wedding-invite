/** Cuộn phim (đầu cuộn) – tự xoay, đặt ở đầu bên trái của dải phim */
export default function FilmReel() {
  return (
    <svg className="reel" viewBox="0 0 120 120" aria-hidden>
      <circle className="reel-rim" cx="60" cy="60" r="56" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} className="reel-hole" cx={60 + 31 * Math.cos((a * Math.PI) / 180)} cy={60 + 31 * Math.sin((a * Math.PI) / 180)} r="12" />
      ))}
      <circle className="reel-hub" cx="60" cy="60" r="10" />
      <circle className="reel-pin" cx="60" cy="60" r="4" />
    </svg>
  )
}
