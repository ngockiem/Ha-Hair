interface BrandLockupProps {
  size?: "sm" | "md" | "hero";
  as?: "h1" | "div" | "span";
  studioAccent?: boolean;
}

export function BrandLockup({
  size = "sm",
  as = "div",
  studioAccent = false,
}: BrandLockupProps) {
  const Tag = as;
  const sizeClass =
    size === "hero"
      ? "brand-lockup--hero"
      : size === "md"
        ? "brand-lockup--md"
        : "brand-lockup--sm";

  return (
    <Tag className={`brand-lockup ${sizeClass}`}>
      <span className="brand-lockup-ha font-display text-espresso">HẠ</span>
      <span className="brand-lockup-stack">
        <span
          className={`brand-lockup-studio font-display ${
            studioAccent ? "text-brass-deep" : "text-espresso"
          }`}
        >
          Studio
        </span>
        <span
          className={`brand-lockup-sub font-label uppercase ${
            studioAccent ? "text-espresso" : "text-brass-deep"
          }`}
        >
          tóc xinh
        </span>
      </span>
    </Tag>
  );
}
