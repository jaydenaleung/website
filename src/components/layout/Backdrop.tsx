interface BackdropProps {
  text: string;
}

export default function Backdrop({ text }: BackdropProps) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 flex select-none items-center justify-center overflow-hidden whitespace-nowrap font-heading text-backdrop uppercase text-foreground/40"
    >
      {text}
    </span>
  );
}
