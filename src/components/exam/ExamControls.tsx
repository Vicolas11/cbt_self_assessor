'use client';

import { Button } from '@/components/ui/button';
import { Loader2, ArrowLeft, ArrowRight } from 'lucide-react';
import { useFormStatus } from 'react-dom';

interface ExamControlsProps {
  onNext: () => void;
  onPrevious: () => void;
  currentIndex: number;
  totalQuestions: number;
}

function SubmitButton({ isLastQuestion }: { isLastQuestion: boolean }) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Submitting...
        </>
      ) : (
        'Finish Exam'
      )}
    </Button>
  );
}

export function ExamControls({
  onNext,
  onPrevious,
  currentIndex,
  totalQuestions,
}: ExamControlsProps) {
  const isFirstQuestion = currentIndex === 0;
  const isLastQuestion = currentIndex === totalQuestions - 1;

  return (
    <div className="mt-6 flex justify-between items-center">
      <Button
        type="button"
        variant="outline"
        onClick={onPrevious}
        disabled={isFirstQuestion}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Previous
      </Button>
      {!isLastQuestion ? (
        <Button type="button" onClick={onNext}>
          Next
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      ) : (
        <SubmitButton isLastQuestion={isLastQuestion} />
      )}
    </div>
  );
}
