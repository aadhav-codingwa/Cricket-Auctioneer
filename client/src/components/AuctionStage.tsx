import { useAuction } from "@/context/AuctionContext";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Users, Coins, MapPin } from "lucide-react";
import silhouette from "@assets/generated_images/mystery_cricketer_silhouette.png";
import { motion, AnimatePresence } from "framer-motion";

export function AuctionStage() {
  const { currentPlayer, teams } = useAuction();

  if (!currentPlayer) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-muted-foreground">
        <h2 className="text-3xl font-display uppercase tracking-widest">Auction Completed</h2>
      </div>
    );
  }

  const soldToTeam = currentPlayer.soldTo ? teams.find(t => t.id === currentPlayer.soldTo) : null;

  return (
    <div className="relative w-full max-w-5xl mx-auto p-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPlayer.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
        >
          {/* Player Image - Left Side */}
          <div className="relative flex justify-center items-center h-[500px] w-full bg-gradient-to-b from-transparent to-black/20 rounded-xl border border-white/5 overflow-hidden">
             {/* Status Badge Overlay */}
            {currentPlayer.status !== 'PENDING' && (
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 px-8 py-4 border-4 text-4xl md:text-6xl font-black uppercase tracking-tighter -rotate-12 backdrop-blur-sm
                  ${currentPlayer.status === 'SOLD' ? 'border-green-500 text-green-500' : 'border-red-600 text-red-600'}
                `}
              >
                {currentPlayer.status}
              </motion.div>
            )}
            
            <img 
              src={silhouette} 
              alt={currentPlayer.name}
              className="h-full w-auto object-contain drop-shadow-[0_0_50px_rgba(255,255,255,0.1)] mask-image-gradient-b"
            />
            
            {/* Base Price Tag */}
            <div className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-lg">
              <span className="text-xs text-muted-foreground uppercase tracking-wider block">Base Price</span>
              <span className="text-2xl font-bold font-mono text-primary">₹ {currentPlayer.basePrice} Cr</span>
            </div>
          </div>

          {/* Player Details - Right Side */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="outline" className="text-sm px-3 py-1 border-primary/50 text-primary">
                  {currentPlayer.role}
                </Badge>
                <div className="flex items-center gap-1 text-muted-foreground text-sm">
                  <MapPin className="w-4 h-4" />
                  {currentPlayer.country}
                </div>
              </div>
              <h1 className="text-6xl md:text-8xl font-display font-bold text-white uppercase tracking-tight leading-[0.9]">
                {currentPlayer.name.split(' ').map((n, i) => (
                  <span key={i} className="block">{n}</span>
                ))}
              </h1>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card p-4 rounded-lg border border-white/5">
                <span className="text-sm text-muted-foreground block mb-1">Career Stats</span>
                <div className="text-xl font-bold">142 Matches</div>
              </div>
              <div className="bg-card p-4 rounded-lg border border-white/5">
                <span className="text-sm text-muted-foreground block mb-1">Age</span>
                <div className="text-xl font-bold">28 Years</div>
              </div>
            </div>

            {currentPlayer.status === 'SOLD' && soldToTeam && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-6 bg-gradient-to-r from-green-900/40 to-green-900/10 border-l-4 border-green-500 rounded-r-lg"
              >
                <div className="text-green-400 text-sm font-bold uppercase tracking-wider mb-2">Acquired By</div>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${soldToTeam.color} flex items-center justify-center font-bold text-white border-2 border-white/20`}>
                    {soldToTeam.code}
                  </div>
                  <div>
                    <div className="text-3xl font-display font-bold">{soldToTeam.name}</div>
                    <div className="text-xl font-mono">₹ {currentPlayer.soldPrice} Cr</div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
