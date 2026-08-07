import type { ComponentProps } from "react";
import Section from "@/components/layout/Section";

type OverviewProps = Omit<ComponentProps<typeof Section>, "id">;

export default function Overview(props: OverviewProps) {
  return <Section id="overview" {...props} />;
}
