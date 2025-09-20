'use client';

import type { Exam } from '@/lib/types';
import { useState, useEffect } from 'react';
import { Question } from './Question';
import { ExamProgressBar } from './ExamProgressBar';
import { ExamControls } from './ExamControls';
import { Card, CardContent } from '@/components/ui/card';
import { submitExam } from '@/lib/actions';
import { useFormStatus } from 'react-dom';
import { Button } from '../ui/button';
import { Loader2 } from 'lucide-react';

export function ExamClient({ exam, theme }: { exam: Exam; theme: string }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(string | null)[]>(
    Array(exam.questions.length).fill(null)
  );
  const [startTime, setStartTime] = useState(0);

  useEffect(() => {
    setStartTime(Date.now());
  }, []);

  const handleSelectOption = (option: string) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = option;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < exam.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const currentQuestion = exam.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / exam.questions.length) * 100;
  
  const submitExamWithData = submitExam.bind(null, theme, exam.questions, selectedAnswers, startTime);

  return (
    <form action={submitExamWithData}>
      <ExamProgressBar value={progress} />
      <Card className="mt-4">
        <CardContent className="p-6">
          <Question
            question={currentQuestion}
            questionNumber={currentQuestionIndex + 1}
            selectedOption={selectedAnswers[currentQuestionIndex]}
            onSelectOption={handleSelectOption}
          />
        </CardContent>
      </Card>
      <ExamControls
        onNext={handleNext}
        onPrevious={handlePrevious}
        currentIndex={currentQuestionIndex}
        totalQuestions={exam.questions.length}
      />
    </form>
  );
}
