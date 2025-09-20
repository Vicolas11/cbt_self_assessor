import { getResult } from '@/lib/data';
import { notFound } from 'next/navigation';
import { ResultsCard } from '@/components/results/ResultsCard';
import { AnswerReview } from '@/components/results/AnswerReview';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type ResultsPageProps = {
  params: {
    id: string;
  };
};

export default function ResultsPage({ params }: ResultsPageProps) {
  const result = getResult(params.id);

  if (!result) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight">Exam Results</h1>
            <p className="text-muted-foreground mt-2">Here&apos;s how you performed on the {result.theme} exam.</p>
        </div>
        <Button variant="outline" asChild>
            <Link href="/dashboard">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
            </Link>
        </Button>
      </div>
      
      <ResultsCard result={result} />
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Answer Review</CardTitle>
        </CardHeader>
        <CardContent>
          <AnswerReview result={result} />
        </CardContent>
      </Card>
    </div>
  );
}
