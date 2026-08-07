import Backdrop from "@/components/layout/Backdrop";

interface LearnMoreProps {
  theme?: "light" | "dark";
  backdrop?: string;
}

export default function LearnMore({ theme = "light", backdrop }: LearnMoreProps) {
  return (
    <section
      id="learn-more"
      className={`theme-${theme} w-full border-t border-border bg-background px-6 py-24 text-center text-foreground sm:px-16 ${backdrop ? "relative overflow-hidden" : ""}`}
    >
      {backdrop && <Backdrop text={backdrop} />}
    </section>
  );
}
