import reflexxLight from "@/assets/reflexx-light-showcase.webp";
import reflexxDark from "@/assets/reflexx-dark.webp";

export function ReflexxThemeImage({
  alt,
  className,
  loading,
}: {
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
}) {
  return (
    <>
      <img
        src={reflexxLight}
        alt={alt}
        width={1536}
        height={1024}
        loading={loading}
        className={`${className ?? ""} dark:hidden`}
      />
      <img
        src={reflexxDark}
        alt={alt}
        width={1536}
        height={1024}
        loading={loading}
        className={`${className ?? ""} hidden dark:block`}
      />
    </>
  );
}
