import type { ExamResult } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Clock, Percent, Target, X } from 'lucide-react';

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}m ${remainingSeconds}s`;
}

export function ResultsCard({ result }: { result: ExamResult }) {
  const scoreColor = result.score >= 70 ? 'text-green-500' : result.score >= 40 ? 'text-yellow-500' : 'text-red-500';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-1">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Final Score</CardTitle>
          <Percent className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className={`text-5xl font-bold font-headline ${scoreColor}`}>{result.score}%</div>
          <p className="text-xs text-muted-foreground">You answered {result.correctAnswers} out of {result.totalQuestions} questions correctly.</p>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="font-headline">Performance Metrics</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Metric title="Correct" value={result.correctAnswers} icon={Check} />
          <Metric title="Incorrect" value={result.incorrectAnswers} icon={X} />
          <Metric title="Time Taken" value={formatTime(result.timeTaken)} icon={Clock} />
          <Metric title="Accuracy" value={`${Math.round((result.correctAnswers / result.totalQuestions) * 100)}%`} icon={Target} />
        </CardContent>
      </Card>
    </div>
  );
}

function Metric({ title, value, icon: Icon }: { title: string, value: string | number, icon: React.ElementType }) {
  return (
    <div className="flex items-start gap-4">
      <div className="p-3 bg-secondary rounded-lg">
        <Icon className="h-6 w-6 text-foreground" />
      </div>
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="text-2xl font-bold font-headline">{value}</p>
      </div>
    </div>
  );
}
