import type { ComponentProps } from "react";
import Section from "@/components/layout/Section";

type OverviewProps = Omit<ComponentProps<typeof Section>, "id">;

export default function Overview(props: OverviewProps) {
  return (
    <Section id="overview" backdrop="OVERVIEW" {...props}>
      <div className="flex flex-col items-center w-full max-w-full px-4 text-center">
        <h2 className="text-[6vw] [font-variation-settings:'opsz'_32] leading-none">
          I AM
        </h2>
        <h1 className="text-[10vw] italic [font-variation-settings:'opsz'_32] leading-none text-center uppercase tracking-tight whitespace-nowrap">
          MULTIDIMENSIONAL
        </h1>
      </div>
      
      <div>

      </div>
    </Section>
  );
}