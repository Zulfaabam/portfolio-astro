import { roughLine } from "drawably";

const closeIcon = [
  roughLine(6, 6, 18, 18, { seed: 42, roughness: 0.85, boil: 0.2 }),
  roughLine(18, 6, 6, 18, { seed: 43, roughness: 0.85, boil: 0.2 }),
].join(" ");

interface Props {
  className?: string;
  size?: number;
}

export default function SketchXIcon({ className, size = 20 }: Props) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={closeIcon} />
    </svg>
  );
}
