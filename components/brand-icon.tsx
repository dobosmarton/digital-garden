import { brandIconPaths } from "@/lib/brand-icons";

type BrandIconProps = {
  name: string;
  className?: string;
};

// Renders a brand logo from simple-icons paths; renders nothing for unknown brands. The icon is
// decorative: every place that uses it names the link or button in text, so screen readers skip it.
export function BrandIcon({ name, className }: BrandIconProps) {
  const path = brandIconPaths[name.toLowerCase()];
  if (!path) return null;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d={path} />
    </svg>
  );
}
