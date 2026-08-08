import { ReactNode } from "react";
import Backdrop from "@/components/layout/Backdrop";

interface SectionProps {
  id: string;
  eyebrow?: string;
  title?: string;
  backdrop?: string;
  children?: ReactNode;
  className?: string;
  theme?: "light" | "dark";
}

export default function Section({
  id,
  eyebrow,
  title,
  backdrop,
  children,
  className = "",
  theme = "light",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`theme-${theme} ${backdrop ? "relative overflow-hidden" : ""} ${className}`}
    >
      {backdrop && <Backdrop text={backdrop} />}
      <div className="mx-auto w-full">
        {eyebrow && (
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted">
            {eyebrow}
          </p>
        )}
        {title && (
          <h2 className="mb-10 text-heading font-semibold tracking-tight">
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}
