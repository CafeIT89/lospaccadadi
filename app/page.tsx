import Hero from "@/components/Hero";
import { GamefoundUpdatesSection } from "@/components/gamefound/GamefoundUpdatesSection";
import { KickstarterUpdatesSection } from "@/components/kickstarter/KickstarterUpdatesSection";
import { GamefoundRankingSidebar } from "@/components/gamefound/GamefoundRankingSidebar";
import TgLudicoSidebar from "@/components/TgLudicoSidebar";
import CheCosaGiochiamoSidebar from "@/components/CheCosaGiochiamoSidebar";
import Settimanale from "@/components/Settimanale";
import CrowdfundingRadar from "@/components/CrowdfundingRadar";
import CrowdfundingRadarSidebar from "@/components/CrowdfundingRadarSidebar";
import Recensioni from "@/components/Recensioni";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Lo Spacca Dadi: recensioni, tutorial, unboxing, TG Ludico e Crowdfunding Radar dedicati al mondo dei giochi da tavolo.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    url: "/",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-white">
      <div className="mx-auto max-w-[1800px] px-4 sm:px-6">
        <div className="grid items-start gap-8 xl:grid-cols-[280px_minmax(0,1fr)_280px]">

          {/* SIDEBAR SINISTRA */}
          <div className="order-2 hidden space-y-6 py-8 xl:order-1 xl:block">
            <TgLudicoSidebar />

            <CrowdfundingRadarSidebar platform="Kickstarter" />

            <CheCosaGiochiamoSidebar />
          </div>

          {/* CONTENUTO CENTRALE */}
          <div className="order-1 min-w-0 xl:order-2">
            <Hero />

            <GamefoundUpdatesSection />

            <KickstarterUpdatesSection />

            {/* CROWDFUNDING RADAR MOBILE E TABLET */}
            <div className="xl:hidden">
              <CrowdfundingRadar />
            </div>

            <Settimanale />

            <div className="px-4 py-8 sm:px-6 xl:hidden">
              <TgLudicoSidebar />
            </div>

            <Recensioni />
          </div>

          {/* SIDEBAR DESTRA */}
          <div className="order-3 hidden space-y-6 py-8 xl:block">
            <GamefoundRankingSidebar />

            <CrowdfundingRadarSidebar platform="Gamefound" />
          </div>

        </div>
      </div>
    </main>
  );
}