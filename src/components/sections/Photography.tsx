import type { ComponentProps } from "react";
import Section from "@/components/layout/Section";

type PhotographyProps = Omit<ComponentProps<typeof Section>, "id">;

export default function Photography(props: PhotographyProps) {
  return <Section id="photography" {...props} />;
}
