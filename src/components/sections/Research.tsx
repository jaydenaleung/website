import type { ComponentProps } from "react";
import Section from "@/components/layout/Section";

type ResearchProps = Omit<ComponentProps<typeof Section>, "id">;

export default function Research(props: ResearchProps) {
  return <Section id="research" {...props} />;
}
