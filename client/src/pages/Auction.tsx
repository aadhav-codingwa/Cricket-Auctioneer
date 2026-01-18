import { AuctionProvider } from "@/context/AuctionContext";
import { AuctionStage } from "@/components/AuctionStage";
import { AdminControls } from "@/components/AdminControls";
import { TeamTicker } from "@/components/TeamTicker";

export default function AuctionPage() {
  return (
    <AuctionProvider>
      <div className="flex h-screen w-full overflow-hidden bg-background text-foreground">
        {/* Main Stage Area */}
        <main className="flex-1 flex flex-col relative overflow-hidden">
          
          {/* Header */}
          <header className="flex items-center justify-between px-8 py-6 z-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary text-black font-display font-bold text-2xl flex items-center justify-center rounded">
                IPL
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold uppercase tracking-widest text-white">Mega Auction 2026</h1>
                <div className="flex items-center gap-2 text-sm text-primary font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  LIVE BROADCAST
                </div>
              </div>
            </div>
          </header>

          {/* Center Stage */}
          <div className="flex-1 flex flex-col justify-center pb-24">
            <AuctionStage />
          </div>

          {/* Admin Controls Overlay */}
          <AdminControls />
        </main>

        {/* Sidebar Ticker */}
        <aside className="w-[350px] hidden lg:block z-20 shadow-2xl shadow-black">
          <TeamTicker />
        </aside>
      </div>
    </AuctionProvider>
  );
}
