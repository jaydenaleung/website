import Backdrop from "@/components/layout/Backdrop";

interface HeroProps {
  theme?: "light" | "dark";
  backdrop?: string;
}

export default function Hero({ theme = "light", backdrop }: HeroProps) {
  return (
    <section
      id="home"
      className={`theme-${theme} flex min-h-screen w-full flex-col justify-between bg-background px-6 py-10 text-foreground sm:px-16 ${backdrop ? "relative overflow-hidden" : ""}`}
    >
      {backdrop && <Backdrop text={backdrop} />}
    </section>
  );
}
