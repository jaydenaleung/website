import type { ComponentProps } from "react";
import Section from "@/components/layout/Section";

type EngineeringProps = Omit<ComponentProps<typeof Section>, "id">;

export default function Engineering(props: EngineeringProps) {
  return <Section id="engineering" {...props} />;
}
