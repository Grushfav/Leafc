export const HERO_IMAGE_WASH_CLASS = "object-cover object-center grayscale";

export function HeroImageWash() {
  return (
    <>
      <div
        className="absolute inset-0 bg-brand-navy/25 mix-blend-multiply"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/75 via-brand-navy/50 to-black/40"
        aria-hidden
      />
    </>
  );
}
