import type { SimpleIcon } from "simple-icons";
import { brandColor } from "../_lib/tech";

type TechLogoProps = {
  icon: SimpleIcon;
  className?: string;
  /** Use the brand colour instead of the inherited text colour. */
  colored?: boolean;
};

export default function TechLogo({ icon, className, colored = true }: TechLogoProps) {
  return (
    <svg
      role="img"
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill={colored ? brandColor(icon.hex) : "currentColor"}
    >
      <path d={icon.path} />
    </svg>
  );
}
