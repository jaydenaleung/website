import Hero from "@/components/sections/Hero";
import Overview from "@/components/sections/Overview";
import Engineering from "@/components/sections/Engineering";
import Research from "@/components/sections/Research";
import Photography from "@/components/sections/Photography";
import Info from "@/components/sections/Info";
import LearnMore from "@/components/sections/LearnMore";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      {/* <Hero /> */}
      <Overview />
      {/* <Engineering theme="dark"/>
      <Research />
      <Photography />
      <Info />
      <LearnMore /> */}
    </div>
  );
}
