import { generateCBTExam } from '@/ai/flows/generate-cbt-exam';
import { ExamClient } from '@/components/exam/ExamClient';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

export const dynamic = 'force-dynamic';

type ExamPageProps = {
  params: {
    theme: string;
  };
};

export default async function ExamPage({ params }: ExamPageProps) {
  const theme = decodeURIComponent(params.theme);
  let examData;
  let error;

  try {
    examData = await generateCBTExam({ theme });
  } catch (e) {
    console.error("Failed to generate exam:", e);
    error = "We couldn't generate the exam questions at this moment. Please try another theme or come back later.";
  }

  return (
    <div>
      <h1 className="text-3xl font-bold font-headline tracking-tight mb-2">
        {theme} Exam
      </h1>
      <p className="text-muted-foreground mb-6">
        Answer all 10 questions to the best of your ability. Good luck!
      </p>

      {error && (
         <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Generation Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {examData && <ExamClient exam={examData} theme={theme} />}
    </div>
  );
}
