import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Team, Player, INITIAL_TEAMS, INITIAL_PLAYERS } from '../data/mockData';
import { useToast } from '@/hooks/use-toast';

interface AuctionContextType {
  teams: Team[];
  players: Player[];
  currentPlayerIndex: number;
  currentPlayer: Player | null;
  markSold: (teamId: string, price: number) => void;
  markUnsold: () => void;
  nextPlayer: () => void;
  prevPlayer: () => void;
}

const AuctionContext = createContext<AuctionContextType | undefined>(undefined);

export function AuctionProvider({ children }: { children: ReactNode }) {
  const [teams, setTeams] = useState<Team[]>(INITIAL_TEAMS);
  const [players, setPlayers] = useState<Player[]>(INITIAL_PLAYERS);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const { toast } = useToast();

  const currentPlayer = players[currentPlayerIndex] || null;

  const markSold = (teamId: string, price: number) => {
    if (!currentPlayer) return;
    
    // Check budget
    const team = teams.find(t => t.id === teamId);
    if (!team) return;
    if (team.budget < price) {
      toast({
        title: "Insufficient Budget!",
        description: `${team.name} only has ${team.budget} Cr remaining.`,
        variant: "destructive"
      });
      return;
    }

    // Update Player
    const updatedPlayers = [...players];
    updatedPlayers[currentPlayerIndex] = {
      ...currentPlayer,
      status: 'SOLD',
      soldTo: teamId,
      soldPrice: price
    };
    setPlayers(updatedPlayers);

    // Update Team
    const updatedTeams = teams.map(t => {
      if (t.id === teamId) {
        return {
          ...t,
          budget: Number((t.budget - price).toFixed(2)),
          roster: [...t.roster, updatedPlayers[currentPlayerIndex]]
        };
      }
      return t;
    });
    setTeams(updatedTeams);

    toast({
      title: "SOLD!",
      description: `${currentPlayer.name} sold to ${team.code} for ${price} Cr`,
      className: "bg-green-600 text-white border-none"
    });
  };

  const markUnsold = () => {
    if (!currentPlayer) return;
    const updatedPlayers = [...players];
    updatedPlayers[currentPlayerIndex] = {
      ...currentPlayer,
      status: 'UNSOLD'
    };
    setPlayers(updatedPlayers);
    
    toast({
      title: "UNSOLD",
      description: `${currentPlayer.name} remains unsold.`,
      variant: "destructive"
    });
  };

  const nextPlayer = () => {
    if (currentPlayerIndex < players.length - 1) {
      setCurrentPlayerIndex(prev => prev + 1);
    }
  };

  const prevPlayer = () => {
    if (currentPlayerIndex > 0) {
      setCurrentPlayerIndex(prev => prev - 1);
    }
  };

  return (
    <AuctionContext.Provider value={{
      teams,
      players,
      currentPlayerIndex,
      currentPlayer,
      markSold,
      markUnsold,
      nextPlayer,
      prevPlayer
    }}>
      {children}
    </AuctionContext.Provider>
  );
}

export function useAuction() {
  const context = useContext(AuctionContext);
  if (context === undefined) {
    throw new Error('useAuction must be used within a AuctionProvider');
  }
  return context;
}
