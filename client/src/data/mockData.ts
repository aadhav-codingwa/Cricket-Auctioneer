export interface Team {
  id: string;
  name: string;
  code: string;
  budget: number; // in Crores
  roster: Player[];
  color: string;
}

export interface Player {
  id: string;
  name: string;
  role: 'Batsman' | 'Bowler' | 'All-Rounder' | 'Wicket Keeper';
  country: string;
  basePrice: number; // in Crores
  image?: string;
  status: 'PENDING' | 'SOLD' | 'UNSOLD';
  soldTo?: string; // Team ID
  soldPrice?: number;
}

export const INITIAL_TEAMS: Team[] = [
  { id: 't1', name: 'Mumbai Indians', code: 'MI', budget: 120, roster: [], color: 'from-blue-600 to-blue-800' },
  { id: 't2', name: 'Chennai Super Kings', code: 'CSK', budget: 120, roster: [], color: 'from-yellow-500 to-yellow-600' },
  { id: 't3', name: 'Royal Challengers Bangalore', code: 'RCB', budget: 120, roster: [], color: 'from-red-600 to-red-800' },
  { id: 't4', name: 'Kolkata Knight Riders', code: 'KKR', budget: 120, roster: [], color: 'from-purple-600 to-purple-800' },
  { id: 't5', name: 'Gujarat Titans', code: 'GT', budget: 120, roster: [], color: 'from-slate-700 to-slate-900' },
  { id: 't6', name: 'Rajasthan Royals', code: 'RR', budget: 120, roster: [], color: 'from-pink-600 to-pink-800' },
];

export const INITIAL_PLAYERS: Player[] = [
  { id: 'p1', name: 'Virat Kohli', role: 'Batsman', country: 'India', basePrice: 2.0, status: 'PENDING' },
  { id: 'p2', name: 'Rohit Sharma', role: 'Batsman', country: 'India', basePrice: 2.0, status: 'PENDING' },
  { id: 'p3', name: 'Jasprit Bumrah', role: 'Bowler', country: 'India', basePrice: 2.0, status: 'PENDING' },
  { id: 'p4', name: 'Ben Stokes', role: 'All-Rounder', country: 'England', basePrice: 2.0, status: 'PENDING' },
  { id: 'p5', name: 'Rashid Khan', role: 'Bowler', country: 'Afghanistan', basePrice: 2.0, status: 'PENDING' },
  { id: 'p6', name: 'Travis Head', role: 'Batsman', country: 'Australia', basePrice: 2.0, status: 'PENDING' },
  { id: 'p7', name: 'Pat Cummins', role: 'All-Rounder', country: 'Australia', basePrice: 2.0, status: 'PENDING' },
  { id: 'p8', name: 'MS Dhoni', role: 'Wicket Keeper', country: 'India', basePrice: 2.0, status: 'PENDING' },
  { id: 'p9', name: 'Jos Buttler', role: 'Wicket Keeper', country: 'England', basePrice: 2.0, status: 'PENDING' },
  { id: 'p10', name: 'Hardik Pandya', role: 'All-Rounder', country: 'India', basePrice: 2.0, status: 'PENDING' },
  { id: 'p11', name: 'Trent Boult', role: 'Bowler', country: 'New Zealand', basePrice: 1.5, status: 'PENDING' },
  { id: 'p12', name: 'Andre Russell', role: 'All-Rounder', country: 'West Indies', basePrice: 1.5, status: 'PENDING' },
];
