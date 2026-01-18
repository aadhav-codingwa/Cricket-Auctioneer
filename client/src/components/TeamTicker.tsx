import { useAuction } from "@/context/AuctionContext";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function TeamTicker() {
  const { teams } = useAuction();

  return (
    <div className="h-full border-l border-white/10 bg-card/50 backdrop-blur-sm flex flex-col w-[350px]">
      <div className="p-4 border-b border-white/10">
        <h2 className="font-display text-xl uppercase tracking-wide text-primary">Team Standings</h2>
        <p className="text-xs text-muted-foreground">Real-time budget tracking</p>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {teams.map((team) => {
            const budgetUsed = 120 - team.budget;
            const budgetPercent = (team.budget / 120) * 100;
            
            return (
              <Card key={team.id} className="border-white/5 bg-black/20 overflow-hidden">
                <div className={`h-1 w-full bg-gradient-to-r ${team.color}`} />
                <CardHeader className="p-3 pb-2 flex flex-row items-center justify-between space-y-0">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${team.color} flex items-center justify-center text-xs font-bold text-white border border-white/10`}>
                      {team.code}
                    </div>
                    <div>
                      <CardTitle className="text-sm font-bold">{team.name}</CardTitle>
                      <span className="text-xs text-muted-foreground">{team.roster.length} Players</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-3 pt-2">
                  <div className="flex justify-between items-end mb-2">
                    <div className="text-xs text-muted-foreground">Budget Left</div>
                    <div className="font-mono font-bold text-lg text-white">₹{team.budget} Cr</div>
                  </div>
                  <Progress value={budgetPercent} className="h-2 bg-white/5" />
                  <div className="mt-3 flex flex-wrap gap-1">
                    {team.roster.slice(-5).map(player => (
                      <div key={player.id} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-muted-foreground border border-white/5">
                        {player.name.split(' ').pop()}
                      </div>
                    ))}
                    {team.roster.length > 5 && (
                      <div className="text-[10px] px-2 py-0.5 text-muted-foreground">
                        +{team.roster.length - 5} more
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
