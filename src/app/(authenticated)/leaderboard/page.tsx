import { LeaderboardTable } from '@/components/leaderboard/LeaderboardTable';
import { mockLeaderboard } from '@/lib/data';

export default function LeaderboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Leaderboard</h1>
        <p className="text-muted-foreground mt-2">See how you rank against other top performers.</p>
      </div>
      <LeaderboardTable users={mockLeaderboard} />
    </div>
  );
}
