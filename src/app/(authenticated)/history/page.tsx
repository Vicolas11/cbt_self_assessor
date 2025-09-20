import { HistoryTable } from '@/components/history/HistoryTable';
import { mockHistory } from '@/lib/data';

export default function HistoryPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Exam History</h1>
        <p className="text-muted-foreground mt-2">Review your past performance and track your progress.</p>
      </div>
      <HistoryTable history={mockHistory} />
    </div>
  );
}
