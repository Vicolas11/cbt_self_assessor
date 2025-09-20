import type { ExamResult } from '@/lib/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AnswerReview({ result }: { result: ExamResult }) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {result.questions.map((q, index) => {
        const userAnswer = result.userAnswers[index];
        const isCorrect = userAnswer === q.correctAnswer;
        return (
          <AccordionItem value={`item-${index}`} key={index}>
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-4 text-left">
                {isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                )}
                <span className="flex-1">
                  Question {index + 1}: {q.question}
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pl-11">
              <div className="space-y-2 text-sm">
                {q.options.map((option, optionIndex) => {
                  const isUserAnswer = userAnswer === option;
                  const isCorrectAnswer = q.correctAnswer === option;
                  return (
                    <div
                      key={optionIndex}
                      className={cn(
                        'p-2 rounded-md',
                        isCorrectAnswer && 'bg-green-100 dark:bg-green-900',
                        isUserAnswer && !isCorrectAnswer && 'bg-red-100 dark:bg-red-900',
                      )}
                    >
                      <p>
                        {option}
                        {isCorrectAnswer && <span className="font-semibold ml-2">(Correct Answer)</span>}
                        {isUserAnswer && !isCorrectAnswer && <span className="font-semibold ml-2">(Your Answer)</span>}
                      </p>
                    </div>
                  );
                })}
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
