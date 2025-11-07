import GlowBackground from "./GlowBackground";
import HeroContent from "./HeroContent";
import PhoneMockup from "./PhoneMockup";

export default function TravelSafetyHero() {
   return (
      <div className="relative flex flex-col   items-center justify-center rounded-4xl text-center min-h-screen w-full max-w-[1250px] mx-auto overflow-hidden bg-[linear-gradient(to_bottom,#fff9f6_40%,#f99359_60%,#fcac80_75%,#ffe2d3_100%)]">
         <GlowBackground />
         <HeroContent />
         <PhoneMockup />
      </div>
   );
}
