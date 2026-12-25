import { Hero } from "@/components/sections/hero";
import { ScrollPlugins } from "@/components/sections/scroll-plugins";
import { ScrollTriggerReady } from "@/components/sections/scroll-trigger-ready";
import { PinWindmill } from "@/components/sections/pin-windmill";
import { TriggerSize } from "@/components/sections/trigger-size";
import { SmootherBreeze } from "@/components/sections/smoother-breeze";
import { SmoothButter } from "@/components/sections/smooth-butter";
import { Mesmerising } from "@/components/sections/mesmerising";
import { Seamless } from "@/components/sections/seamless";
import { ObserverSection } from "@/components/sections/observer";
import { PluginCards } from "@/components/sections/plugin-cards";
import { CommunityDemos } from "@/components/sections/community-demos";
import { Showcase } from "@/components/sections/showcase";
import { SiteFooter } from "@/components/site-footer";

export default function Page() {
  return (
    <>
      <main>
        <Hero />
        <ScrollPlugins />
        <ScrollTriggerReady />
        <PinWindmill />
        <TriggerSize />
        <SmootherBreeze />
        <SmoothButter />
        <Mesmerising />
        <Seamless />
        <ObserverSection />

        <div className="pink-zone" id="tools">
          <PluginCards />
          <CommunityDemos />
        </div>

        <Showcase />
      </main>
      <SiteFooter />
    </>
  );
}
