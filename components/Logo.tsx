type Props = { size?: number; tone?: "mint" | "ink" };

export function LogoMark({ size = 40, tone = "mint" }: Props) {
  const bg = tone === "mint" ? "#3DDC97" : "#0C2621";
  const fg = tone === "mint" ? "#0C2621" : "#3DDC97";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill={bg} />
      <path d="M14 9v21h7.5a6.5 6.5 0 0 0 0-13H18.5" fill="none" stroke={fg} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21.5 13.5 18 17l3.5 3.5" fill="none" stroke={fg} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
