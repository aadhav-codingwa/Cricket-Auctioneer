import { useAuction } from "@/context/AuctionContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { Hammer, Ban, ChevronRight, ChevronLeft } from "lucide-react";

export function AdminControls() {
  const { 
    teams, 
    currentPlayer, 
    markSold, 
    markUnsold, 
    nextPlayer, 
    prevPlayer,
    currentPlayerIndex,
    players
  } = useAuction();

  const [selectedTeam, setSelectedTeam] = useState<string>("");
  const [soldPrice, setSoldPrice] = useState<string>("");

  const handleSold = () => {
    if (!selectedTeam || !soldPrice) return;
    markSold(selectedTeam, Number(soldPrice));
    setSelectedTeam("");
    setSoldPrice("");
  };

  if (!currentPlayer) return null;

  const isProcessed = currentPlayer.status !== 'PENDING';

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-white/10 p-4 z-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Navigation Controls */}
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={prevPlayer} disabled={currentPlayerIndex === 0}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="text-sm font-mono text-muted-foreground">
            {currentPlayerIndex + 1} / {players.length}
          </div>
          <Button variant="outline" size="icon" onClick={nextPlayer} disabled={currentPlayerIndex === players.length - 1}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4 flex-1 justify-center">
          {!isProcessed ? (
            <>
              <div className="flex gap-2 items-end">
                <div className="grid w-[180px] items-center gap-1.5">
                  <Label htmlFor="team">Winning Team</Label>
                  <Select value={selectedTeam} onValueChange={setSelectedTeam}>
                    <SelectTrigger id="team" className="bg-background">
                      <SelectValue placeholder="Select Team" />
                    </SelectTrigger>
                    <SelectContent>
                      {teams.map(team => (
                        <SelectItem key={team.id} value={team.id}>
                          {team.code} - {team.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid w-[120px] items-center gap-1.5">
                  <Label htmlFor="price">Price (Cr)</Label>
                  <Input 
                    type="number" 
                    id="price" 
                    placeholder="0.00" 
                    step="0.05"
                    className="bg-background"
                    value={soldPrice}
                    onChange={(e) => setSoldPrice(e.target.value)}
                  />
                </div>

                <Button 
                  onClick={handleSold}
                  className="bg-green-600 hover:bg-green-700 text-white gap-2 font-bold"
                  disabled={!selectedTeam || !soldPrice}
                >
                  <Hammer className="w-4 h-4" />
                  SOLD
                </Button>
              </div>

              <div className="w-px h-10 bg-white/10 mx-2" />

              <Button 
                variant="destructive" 
                onClick={markUnsold}
                className="gap-2 font-bold"
              >
                <Ban className="w-4 h-4" />
                UNSOLD
              </Button>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <span className="text-muted-foreground font-mono uppercase tracking-widest">
                Player Processed: <span className={currentPlayer.status === 'SOLD' ? 'text-green-500' : 'text-red-500'}>{currentPlayer.status}</span>
              </span>
              <Button variant="secondary" onClick={nextPlayer}>
                Next Player <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
