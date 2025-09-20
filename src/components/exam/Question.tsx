'use client';

import type { Question as QuestionType } from '@/lib/types';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardDescription, CardHeader, CardTitle } from '../ui/card';

interface QuestionProps {
  question: QuestionType;
  questionNumber: number;
  selectedOption: string | null;
  onSelectOption: (option: string) => void;
}

export function Question({
  question,
  questionNumber,
  selectedOption,
  onSelectOption,
}: QuestionProps) {
  return (
    <div>
      <p className="text-sm font-semibold text-primary mb-2">Question {questionNumber}</p>
      <h2 className="text-xl font-semibold">{question.question}</h2>
      <RadioGroup
        value={selectedOption ?? ''}
        onValueChange={onSelectOption}
        className="mt-6 space-y-3"
      >
        {question.options.map((option, index) => (
          <Label
            key={index}
            className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors duration-200 ${
              selectedOption === option
                ? 'border-primary bg-primary/10'
                : 'border-border hover:bg-secondary/50'
            }`}
          >
            <RadioGroupItem value={option} id={`option-${index}`} />
            <span>{option}</span>
          </Label>
        ))}
      </RadioGroup>
    </div>
  );
}
