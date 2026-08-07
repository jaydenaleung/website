import type { ComponentProps } from "react";
import Section from "@/components/layout/Section";

type InfoProps = Omit<ComponentProps<typeof Section>, "id">;

export default function Info(props: InfoProps) {
  return <Section id="info" {...props} />;
}
