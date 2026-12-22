import hero from "@/assets/hero.jpg";

export function HeroMedia() {
  return (
    <img
      src={hero}
      alt="Model laughing mid-stride in a coral blazer, yellow knit and lavender trousers"
      fetchPriority="high"
      width={1152}
      height={1440}
      className="absolute inset-0 h-full w-full object-cover object-top"
    />
  );
}
